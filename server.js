const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json({ limit: '25mb' }));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost')
    ? { rejectUnauthorized: false }
    : false
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS proyectos (
      id TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

initDb().catch(err => console.error('Error inicializando DB:', err));

app.get('/', (_req, res) => {
  res.json({ ok: true, service: 'cotizaciones-app-kipreos' });
});

app.get('/api/proyectos', async (_req, res) => {
  try {
    const r = await pool.query('SELECT data FROM proyectos ORDER BY updated_at DESC');
    res.json(r.rows.map(row => row.data));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/proyectos/:id', async (req, res) => {
  try {
    const id = String(req.params.id || '').trim();
    const payload = req.body || {};
    if (!id) return res.status(400).json({ error: 'ID inválido' });
    payload.id = id;
    await pool.query(
      `INSERT INTO proyectos (id, data, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
      [id, JSON.stringify(payload)]
    );
    res.json({ ok: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/proyectos/:id', async (req, res) => {
  try {
    const id = String(req.params.id || '').trim();
    await pool.query('DELETE FROM proyectos WHERE id = $1', [id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function sanitizeUrl(rawUrl) {
  let u = String(rawUrl || '').replace(/[\r\n\s]+/g, '').trim();
  const mdMatch = u.match(/^\[([^\]]+)\]\([^)]+\)(.*)$/);
  if (mdMatch) {
    u = mdMatch[1] + mdMatch[2];
  }
  return u.replace(/^[\[\]()]+/, '');
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const cleanUrl = sanitizeUrl(url);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(cleanUrl, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function normalizeCurrencyCode(rawCur) {
  const s = String(rawCur || '').trim().toUpperCase();
  if (['USD', 'US$', 'U$S', 'DOLAR', 'DÓLAR', 'DOLARES', 'DÓLARES'].includes(s)) return 'USD';
  if (['EUR', '€', 'EURO', 'EUROS'].includes(s)) return 'EUR';
  if (['UF', 'UNIDAD DE FOMENTO'].includes(s)) return 'UF';
  if (['CLP', '$', 'PESO', 'PESOS'].includes(s)) return 'CLP';
  return ['CLP', 'UF', 'USD', 'EUR'].includes(s) ? s : 'CLP';
}

function extractJsonObject(rawText) {
  const clean = String(rawText || '')
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(clean);
  } catch (_) {
    const first = clean.indexOf('{');
    const last = clean.lastIndexOf('}');
    if (first >= 0 && last > first) {
      return JSON.parse(clean.slice(first, last + 1));
    }
    throw new Error('La IA no devolvió un JSON válido');
  }
}

function normalizeParsedQuote(parsed, motorUsado) {
  const cd = (parsed?.condiciones && typeof parsed.condiciones === 'object') ? parsed.condiciones : {};
  const numOrEmpty = v => {
    if (v === '' || v === null || v === undefined) return '';
    const n = Number(String(v).replace(',', '.').replace(/[^0-9.-]/g, ''));
    return Number.isFinite(n) ? n : '';
  };

  const catSugerida = String(parsed?.catSugerida || '').trim();
  const items = Array.isArray(parsed?.items)
    ? parsed.items.map(it => ({
        cat: String(it?.cat || catSugerida || '').trim(),
        desc: String(it?.desc || '').trim(),
        unit: String(it?.unit || '').trim(),
        qty: Number(it?.qty) > 0 ? Number(it?.qty) : 1,
        price: Number(it?.price) >= 0 ? Number(it?.price) : 0
      })).filter(it => it.desc || it.price > 0)
    : [];

  const condiciones = {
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
  };

  const hasCond = Object.values(condiciones).some(v => v !== '' && v !== 'días hábiles' && v !== 'meses');

  return {
    ok: items.length > 0 || hasCond,
    payload: {
      motorUsado,
      provName: String(parsed?.provName || '').trim(),
      catSugerida,
      date: String(parsed?.date || '').trim(),
      currency: normalizeCurrencyCode(parsed?.currency),
      withIva: Boolean(parsed?.withIva),
      condiciones,
      items
    }
  };
}

function buildQuotePrompt(textHint) {
  return (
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
    'Instrucciones:\n' +
    '1. "provName": empresa que cotiza. "catSugerida": categoría general.\n' +
    '2. "currency": estrictamente "CLP", "UF", "USD" o "EUR". Si ves "US$", "USD", "U$S" o "dólares", usa "USD" (nunca "EUR"). Si ves "€", "EUR" o "euros", usa "EUR". Si viene en UF, usa "UF".\n' +
    '3. "date": YYYY-MM-DD o "".\n' +
    '4. "withIva": true si indica +IVA / IVA 19%, false si no.\n' +
    '5. "items": extrae TODAS las líneas cotizadas reales (desc, unit, qty numérico, price numérico unitario). NO metas subtotales, totales, neto, IVA ni notas como ítems.\n' +
    '6. "condiciones": extrae formaPago, anticipoPct, lugarEntrega, plazoNum, plazoUnidad, plazoDetalle, validezDias, validezNota, origen, arancelPct, garantiaNum, garantiaUnidad, incluye, noIncluye, observaciones.\n' +
    '7. Responde exclusivamente el JSON válido.' +
    (textHint ? '\nContexto del proyecto: ' + String(textHint).slice(0, 500) : '')
  );
}

async function callGemini(model, apiKey, parts, jsonMode = false, timeoutMs = 12000) {
  const cleanModel = String(model || '').replace(/[\r\n\s]+/g, '').trim();
  const cleanKey = String(apiKey || '').replace(/[\r\n\s]+/g, '').trim();
  const url = '[https://generativelanguage.googleapis.com/v1beta/models/](https://generativelanguage.googleapis.com/v1beta/models/)' +
    encodeURIComponent(cleanModel) +
    ':generateContent?key=' +
    encodeURIComponent(cleanKey);

  const generationConfig = { temperature: jsonMode ? 0.1 : 0.25 };
  if (jsonMode) generationConfig.responseMimeType = 'application/json';

  const r = await fetchWithTimeout(
    url,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig
      })
    },
    timeoutMs
  );
  if (!r.ok) {
    const errText = await r.text();
    throw new Error(`(${cleanModel} HTTP ${r.status}) ${errText.slice(0, 140)}`);
  }
  const data = await r.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

app.post('/api/leer-cotizacion-visual', async (req, res) => {
  try {
    const geminiKey = String(process.env.GEMINI_API_KEY || '').replace(/[\r\n\s]+/g, '').trim();
    if (!geminiKey) {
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
      const mType = img.mimeType || mimeType || 'image/jpeg';
      parts.push({
        inlineData: {
          mimeType: mType,
          data: cleanBase64
        }
      });
    }

    if (!parts.length) {
      return res.status(400).json({ error: 'Las imágenes enviadas no tienen datos válidos.' });
    }

    parts.push({ text: buildQuotePrompt(textHint) });

    const modelos = [
      { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', timeout: 14000 },
      { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite', timeout: 12000 }
    ];

    const errores = [];
    for (const m of modelos) {
      try {
        const rawText = await callGemini(m.id, geminiKey, parts, true, m.timeout);
        const parsed = extractJsonObject(rawText);
        const normalized = normalizeParsedQuote(parsed, m.label);
        if (normalized.ok) {
          return res.json(normalized.payload);
        }
        errores.push(`${m.label} devolvió sin datos`);
      } catch (err) {
        errores.push(err?.message || `${m.label} falló`);
      }
    }

    return res.status(502).json({
      error: 'Gemini no pudo leer este archivo en este momento: ' + errores.join(' | ')
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Error interno al leer cotización visual.' });
  }
});

app.post('/api/asistente-ia', async (req, res) => {
  try {
    const geminiKey = String(process.env.GEMINI_API_KEY || '').replace(/[\r\n\s]+/g, '').trim();
    if (!geminiKey) {
      return res.status(500).json({ error: 'Falta configurar GEMINI_API_KEY en Render.' });
    }

    const { pregunta, proyecto } = req.body || {};
    if (!String(pregunta || '').trim()) {
      return res.status(400).json({ error: 'Escribe una consulta para el asistente.' });
    }

    const systemPrompt =
      'Eres el Asistente IA de KIPREOS. Responde en español de forma clara, directa y útil a CUALQUIER tipo de duda que te hagan: ' +
      'si la consulta trata sobre cotizaciones, proveedores, precios, monedas, plazos, condiciones o compras técnicas, usa los datos del proyecto actual sin inventar cifras ni condiciones inexistentes; ' +
      'si la consulta es una duda general, técnica, de cálculo, redacción, normativa o de cualquier otro tema, respóndela con normalidad y claridad.';

    const contextBlock = proyecto
      ? `\nContexto del proyecto activo (úsalos solo si la duda se relaciona con este proyecto):\n${JSON.stringify(proyecto, null, 2).slice(0, 12000)}\n`
      : '\nNo hay proyecto activo seleccionado.\n';

    const userPrompt = `${systemPrompt}\n${contextBlock}\nPregunta o duda:\n${String(pregunta).trim()}`;
    const parts = [{ text: userPrompt }];

    const modelos = [
      { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', timeout: 12000 },
      { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite', timeout: 10000 }
    ];

    const errores = [];
    for (const m of modelos) {
      try {
        const reply = await callGemini(m.id, geminiKey, parts, false, m.timeout);
        if (reply && reply.trim()) {
          return res.json({ reply: reply.trim(), motorUsado: m.label });
        }
        errores.push(`${m.label} devolvió vacío`);
      } catch (err) {
        errores.push(err?.message || `${m.label} falló`);
      }
    }

    return res.status(502).json({ error: errores.join(' | ') || 'Gemini no respondió.' });
  } catch (err) {
    return res.status(502).json({ error: err.message || 'Error en el asistente IA.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor KIPREOS corriendo en puerto', PORT));
