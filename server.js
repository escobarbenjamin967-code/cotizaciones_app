app.post('/api/leer-cotizacion-visual', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Falta configurar GEMINI_API_KEY en Render.' });
    }

    const { images, mimeType, textHint } = req.body || {};
    const list = Array.isArray(images) ? images : [];
    if (!list.length) {
      return res.status(400).json({ error: 'No se recibieron imágenes para leer.' });
    }

    const parts = [];
    for (const img of list.slice(0, 5)) {
      if (!img || typeof img !== 'object') continue;
      const cleanBase64 = String(img.base64 || '').replace(/^data:[^;]+;base64,/, '').trim();
      if (!cleanBase64) continue;
      parts.push({
        inlineData: {
          mimeType: img.mimeType || mimeType || 'image/jpeg',
          data: cleanBase64
        }
      });
    }

    if (!parts.length) {
      return res.status(400).json({ error: 'Las imágenes enviadas no tienen datos válidos.' });
    }

    parts.push({
      text:
        'Eres un extractor experto de cotizaciones técnicas y comerciales. Analiza TODO el contenido visible (tablas, encabezados, notas, recuadros y pies de página) y responde ÚNICAMENTE con un JSON válido (sin markdown ni texto extra) usando esta estructura exacta:\n' +
        '{\n' +
        '  "provName": "",\n' +
        '  "catSugerida": "",\n' +
        '  "date": "",\n' +
        '  "currency": "CLP",\n' +
        '  "withIva": false,\n' +
        '  "condiciones": {\n' +
        '    "formaPago": "",\n' +
        '    "anticipoPct": "",\n' +
        '    "lugarEntrega": "",\n' +
        '    "plazoNum": "",\n' +
        '    "plazoUnidad": "días hábiles",\n' +
        '    "plazoDetalle": "",\n' +
        '    "validezDias": "",\n' +
        '    "validezNota": "",\n' +
        '    "origen": "",\n' +
        '    "arancelPct": "",\n' +
        '    "garantiaNum": "",\n' +
        '    "garantiaUnidad": "meses",\n' +
        '    "incluye": "",\n' +
        '    "noIncluye": "",\n' +
        '    "observaciones": ""\n' +
        '  },\n' +
        '  "items": [\n' +
        '    {"cat": "", "desc": "", "unit": "", "qty": 1, "price": 0}\n' +
        '  ]\n' +
        '}\n\n' +
        'Instrucciones para determinar TODO con precisión:\n' +
        '1. Determina "provName" (empresa que cotiza, ej. HORMITEK) y "catSugerida" (categoría general si es clara, ej. PREFABRICADOS, TRANSFORMADORES, EQUIPOS, SERVICIOS).\n' +
        '2. Determina "currency" ("CLP", "UF", "USD" o "EUR"). Si los precios vienen en UF, usa "UF".\n' +
        '3. Determina "date" en formato YYYY-MM-DD si aparece fecha de cotización, o "".\n' +
        '4. Determina "withIva" (true si se indica +IVA / IVA 19% / neto + IVA, false si está exento o no aplica).\n' +
        '5. En "items", extrae TODAS las líneas cotizadas reales (descripción clara, unidad/comentario en "unit", cantidad numérica en "qty" y valor unitario numérico en "price"). NO metas filas de subtotal, total, neto, IVA, direcciones, teléfonos, dimensiones sueltas ni condiciones generales como ítems.\n' +
        '6. En "condiciones", extrae TODO lo comercial y técnico: formaPago, anticipoPct (número o ""), lugarEntrega (incoterm o lugar/obra), plazoNum (número o ""), plazoUnidad ("días hábiles", "días corridos", "meses", "semanas", etc.), plazoDetalle (desde qué hito corre el plazo), validezDias (número o ""), validezNota, origen (país/procedencia), arancelPct (número o ""), garantiaNum (número o ""), garantiaUnidad, incluye (viñetas/ítems incluidos), noIncluye (exclusiones) y observaciones (especificaciones técnicas o notas relevantes).\n' +
        '7. Responde exclusivamente el JSON válido.' +
        (textHint ? '\nContexto del proyecto: ' + String(textHint).slice(0, 500) : '')
    });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!r.ok) {
      const errText = await r.text();
      return res.status(502).json({ error: 'Error al consultar Gemini: ' + errText.slice(0, 250) });
    }

    const data = await r.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    const cd = (parsed.condiciones && typeof parsed.condiciones === 'object') ? parsed.condiciones : {};

    const numOrEmpty = v => {
      if (v === '' || v === null || v === undefined) return '';
      const n = Number(String(v).replace(',', '.').replace(/[^0-9.-]/g, ''));
      return Number.isFinite(n) ? n : '';
    };

    return res.json({
      provName: String(parsed.provName || '').trim(),
      catSugerida: String(parsed.catSugerida || '').trim(),
      date: String(parsed.date || '').trim(),
      currency: ['CLP', 'UF', 'USD', 'EUR'].includes(parsed.currency) ? parsed.currency : 'CLP',
      withIva: Boolean(parsed.withIva),
      condiciones: {
        formaPago: String(cd.formaPago || '').trim(),
        anticipoPct: numOrEmpty(cd.anticipoPct),
        lugarEntrega: String(cd.lugarEntrega || '').trim(),
        plazoNum: numOrEmpty(cd.plazoNum),
        plazoUnidad: String(cd.plazoUnidad || 'días hábiles').trim(),
        plazoDetalle: String(cd.plazoDetalle || '').trim(),
        validezDias: numOrEmpty(cd.validezDias),
        validezNota: String(cd.validezNota || '').trim(),
        origen: String(cd.origen || '').trim(),
        arancelPct: numOrEmpty(cd.arancelPct),
        garantiaNum: numOrEmpty(cd.garantiaNum),
        garantiaUnidad: String(cd.garantiaUnidad || 'meses').trim(),
        incluye: String(cd.incluye || '').trim(),
        noIncluye: String(cd.noIncluye || '').trim(),
        observaciones: String(cd.observaciones || '').trim()
      },
      items: Array.isArray(parsed.items)
        ? parsed.items.map(it => ({
            cat: String(it.cat || parsed.catSugerida || '').trim(),
            desc: String(it.desc || '').trim(),
            unit: String(it.unit || '').trim(),
            qty: Number(it.qty) > 0 ? Number(it.qty) : 1,
            price: Number(it.price) >= 0 ? Number(it.price) : 0
          }))
        : []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Error interno al leer cotización visual.' });
  }
});
