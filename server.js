import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('localhost')
          ? { rejectUnauthorized: false }
          : false,
    })
  : null;

const memoryProjects = new Map();
let tableReady = false;

async function ensureTable(force = false) {
  if (!pool) return;
  if (tableReady && !force) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS proyectos (
      id TEXT PRIMARY KEY,
      year INTEGER,
      name TEXT,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await pool.query(`
    ALTER TABLE proyectos ADD COLUMN IF NOT EXISTS year INTEGER;
    ALTER TABLE proyectos ADD COLUMN IF NOT EXISTS name TEXT;
    ALTER TABLE proyectos ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
  `);
  tableReady = true;
}

if (pool) {
  ensureTable(true).catch((err) => {
    console.error('Error inicializando tabla proyectos:', err.message);
  });
}

const VISION_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractJsonText(apiPayload) {
  const candidates = apiPayload?.candidates || [];
  for (const cand of candidates) {
    const parts = cand?.content?.parts || [];
    for (const part of parts) {
      if (typeof part?.text === 'string' && part.text.trim()) {
        const raw = part.text
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();

        const firstBrace = raw.indexOf('{');
        const lastBrace = raw.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
          return raw.slice(firstBrace, lastBrace + 1);
        }
        return raw;
      }
    }
  }
  return '{}';
}

function toNumberOrEmpty(val) {
  if (val === null || val === undefined || val === '') return '';
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  let s = String(val).trim();
  if (!s) return '';
  if (/[a-zA-Z?¿@]/.test(s) && !/^(?:clp|uf|usd|us\$|eur|€|\$)\s*-?[\d.,]+$/i.test(s)) {
    return '';
  }
  s = s.replace(/\b(?:clp|uf|usd|us\$|eur|€|\$)\b/gi, '').trim();
  if (!/^-?[\d.,]+$/.test(s)) return '';

  const hasComma = s.includes(',');
  const hasDot = s.includes('.');
  if (hasComma && hasDot) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (hasComma) {
    const parts = s.split(',');
    if (parts.length === 2 && parts[1].length === 3 && Number(parts[0]) >= 100) {
      s = parts.join('');
    } else {
      s = s.replace(',', '.');
    }
  } else if (hasDot) {
    const dotParts = s.split('.');
    if (dotParts.length > 2) {
      s = dotParts.join('');
    } else if (dotParts.length === 2 && dotParts[1].length === 3) {
      const asThousand = Number(dotParts.join(''));
      const asDecimal = Number(s);
      s = asThousand > 5000 ? String(asThousand) : String(asDecimal);
    }
  }

  const num = Number(s);
  return Number.isFinite(num) ? num : '';
}

function looksLikePhoneOrContact(str) {
  const s = String(str || '').trim();
  if (!s) return false;
  const n = s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (/\b(fono|tel|telefono|cel|celular|movil|whatsapp|wasap|anexo|contacto|ventas|email|correo|@)\b/.test(n)) {
    return true;
  }
  if (/(?:\+?56\s*)?9[\s.-]?\d{4}[\s.-]?\d{4}\b/.test(s)) return true;
  if (/\b(?:600|800)[\s.-]?\d{3}[\s.-]?\d{3,4}\b/.test(s)) return true;
  if (/\(\s*\d{1,3}\s*\)\s*\d[\d\s.-]{6,}/.test(s)) return true;

  const digitsOnly = s.replace(/\D/g, '');
  if (/^[+\d\s().-]{8,16}$/.test(s) && digitsOnly.length >= 8 && digitsOnly.length <= 11) {
    return true;
  }
  return false;
}

function looksLikeSummaryOrMetaLine(str) {
  const n = String(str || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');

  if (!n) return true;
  if (/^(total|subtotal|neto|iva|descuento|banco|cuenta corriente|tipo de cuenta|rut|giro)\b/.test(n)) {
    return true;
  }
  if (/^(cliente|proyecto|referencia|oferta|cotizacion n|fecha|atencion|a la atencion|estimado|estimados|siguiendo sus instrucciones|atentamente|saludos|plazo de entrega|validez de la oferta|forma de pago|condiciones de pago|incoterm|garantia|embalaje|tolerancia|lme cu|lme al)\b/.test(n)) {
    return true;
  }
  return false;
}

function matchKnownCategory(rawCat, knownCategories = []) {
  const clean = String(rawCat || '').trim();
  if (!clean) return '';
  if (!Array.isArray(knownCategories) || !knownCategories.length) return clean;

  const norm = (x) =>
    String(x || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const target = norm(clean);
  const exact = knownCategories.find((k) => norm(k) === target);
  return exact || '';
}

function normalizeExtractedQuote(rawObj, knownCategories = []) {
  const obj = rawObj && typeof rawObj === 'object' ? rawObj : {};
  const condRaw = obj.condiciones && typeof obj.condiciones === 'object' ? obj.condiciones : {};
  const validCurrencies = ['CLP', 'UF', 'USD', 'EUR'];
  const currency = validCurrencies.includes(String(obj.currency || '').toUpperCase())
    ? String(obj.currency).toUpperCase()
    : 'CLP';

  const catSugerida = matchKnownCategory(obj.catSugerida, knownCategories);
  const rawProv = String(obj.provName || '').trim();
  const cleanProv =
    looksLikePhoneOrContact(rawProv) || /^kipreos$/i.test(rawProv) ? '' : rawProv;

  const items = Array.isArray(obj.items)
    ? obj.items
        .filter((it) => it && typeof it === 'object')
        .filter((it) => {
          const desc = String(it.desc || '').trim();
          const unit = String(it.unit || '').trim();
          if (!desc) return false;
          if (looksLikePhoneOrContact(desc) || looksLikePhoneOrContact(unit)) return false;
          if (looksLikeSummaryOrMetaLine(desc)) return false;
          return true;
        })
        .map((it) => {
          const itemCur = validCurrencies.includes(String(it.currency || '').toUpperCase())
            ? String(it.currency).toUpperCase()
            : currency;
          const qtyNum = toNumberOrEmpty(it.qty);
          const priceNum = toNumberOrEmpty(it.price);
          const matchedCat = matchKnownCategory(it.cat, knownCategories) || catSugerida;
          const itProv = String(it.provName || cleanProv || '').trim();
          return {
            cat: matchedCat,
            provName: /^kipreos$/i.test(itProv) ? cleanProv : itProv,
            desc: String(it.desc || '').trim(),
            unit: String(it.unit || '').trim(),
            qty: qtyNum === '' || qtyNum <= 0 ? 1 : qtyNum,
            currency: itemCur,
            price: priceNum === '' ? 0 : priceNum,
            withIva: typeof it.withIva === 'boolean' ? it.withIva : Boolean(obj.withIva),
          };
        })
        .filter((it) => it.desc && it.price >= 0)
    : [];

  return {
    provName: cleanProv,
    catSugerida,
    date: String(obj.date || '').trim(),
    currency,
    withIva: Boolean(obj.withIva),
    condiciones: {
      formaPago: String(condRaw.formaPago || '').trim(),
      anticipoPct: toNumberOrEmpty(condRaw.anticipoPct),
      lugarEntrega: String(condRaw.lugarEntrega || '').trim(),
      plazoNum: toNumberOrEmpty(condRaw.plazoNum),
      plazoUnidad: String(condRaw.plazoUnidad || '').trim(),
      plazoDetalle: String(condRaw.plazoDetalle || '').trim(),
      validezDias: toNumberOrEmpty(condRaw.validezDias),
      validezNota: String(condRaw.validezNota || '').trim(),
      origen: String(condRaw.origen || '').trim(),
      arancelPct: toNumberOrEmpty(condRaw.arancelPct),
      garantiaNum: toNumberOrEmpty(condRaw.garantiaNum),
      garantiaUnidad: String(condRaw.garantiaUnidad || '').trim(),
      incluye: String(condRaw.incluye || '').trim(),
      noIncluye: String(condRaw.noIncluye || '').trim(),
      observaciones: String(condRaw.observaciones || '').trim(),
    },
    items,
  };
}

async function callModelOnce(model, apiKey, parts, systemInstruction) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0,
        maxOutputTokens: 8192,
        responseMimeType: 'application/json',
      },
    }),
  });

  const bodyText = await resp.text();
  if (!resp.ok) {
    const err = new Error(`(${model} HTTP ${resp.status}) ${bodyText.slice(0, 240)}`);
    err.status = resp.status;
    throw err;
  }

  const parsedApi = JSON.parse(bodyText);
  const cleanJson = extractJsonText(parsedApi);
  const parsedQuote = JSON.parse(cleanJson);
  return parsedQuote;
}

async function extractQuoteWithGemini(images, textHint = '', knownCategories = []) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Falta GEMINI_API_KEY en las variables de entorno del servidor.');
  }

  const catList = Array.isArray(knownCategories) && knownCategories.length
    ? knownCategories.join(', ')
    : '';

  const systemInstruction = `
Eres un extractor técnico estricto de cotizaciones para ingeniería y construcción (KIPREOS).
Reglas obligatorias:
1. Sé 100% literal y conservador: NO adivines, NO completes, NO bromees ni inventes datos que no aparezcan claramente en la cotización.
2. Si un campo no aparece o no está claro en el documento, déjalo como "" (o 0 solo en price si no hay precio explícito). Nunca inventes plazos, garantías, anticipos, monedas ni porcentajes.
3. NUNCA extraigas números de teléfono, celulares, anexos, WhatsApp, correos, RUTs ni datos bancarios como ítems, cantidades ni precios.
4. NUNCA incluyas líneas de resumen o totales (Total, Subtotal, Neto, IVA, Descuento), encabezados ("Cliente:", "Proyecto:", "Referencia:", "Oferta:", "Cotización N°"), direcciones ni cláusulas de condiciones ("Plazo de entrega", "Validez de la oferta", "Forma de pago", "Incoterm", "Tolerancia", "Embalaje", "LME") como ítems. Lleva las condiciones comerciales al objeto "condiciones".
5. Para "provName", pon el proveedor/fabricante que emite la cotización (nunca el cliente "KIPREOS" si aparece como cliente).
6. Para "cat" y "catSugerida", usa ÚNICAMENTE un nombre exacto de esta lista si corresponde claramente: [${catList}]. Si no encaja con seguridad, deja "".
7. Lee TODAS las páginas e imágenes enviadas de arriba a abajo y respeta las columnas de tablas (cantidad, unidad, precio unitario, moneda). Traduce al español claro las descripciones, unidades y condiciones, pero conserva intactos códigos de modelo/pieza, normas, dimensiones, calibres, cantidades y montos.
8. En tablas con columnas de cantidad, descripción/tipo, precio unitario y subtotal, asigna a "qty" la cantidad y a "price" el precio unitario (nunca el subtotal de la fila). Si el precio unitario no está definido o dice algo como "¿Seccion??" o "A consultar", deja "price" en 0.
9. Si en el contexto aparece una cotización ya iniciada, úsala solo como referencia de estilo/categoría/moneda, pero no inventes ítems que no estén en la cotización subida.
10. Devuelve ÚNICAMENTE JSON válido sin texto adicional.
`.trim();

  const parts = [];

  if (textHint && String(textHint).trim()) {
    parts.push({ text: `Contexto / texto extraído de apoyo:\n${String(textHint).trim().slice(0, 12000)}` });
  }

  parts.push({
    text: `Extrae los datos literales de esta cotización y devuélvelos en este JSON exacto:
{
  "provName": "nombre del proveedor o vacío",
  "catSugerida": "categoría exacta o vacío",
  "date": "YYYY-MM-DD o vacío",
  "currency": "CLP" | "UF" | "USD" | "EUR",
  "withIva": true | false,
  "condiciones": {
    "formaPago": "",
    "anticipoPct": "",
    "lugarEntrega": "",
    "plazoNum": "",
    "plazoUnidad": "",
    "plazoDetalle": "",
    "validezDias": "",
    "validezNota": "",
    "origen": "",
    "arancelPct": "",
    "garantiaNum": "",
    "garantiaUnidad": "",
    "incluye": "",
    "noIncluye": "",
    "observaciones": ""
  },
  "items": [
    {
      "cat": "categoría exacta o vacío",
      "provName": "proveedor o vacío",
      "desc": "descripción literal en español + código original si existe",
      "unit": "unidad o comentario literal en español",
      "qty": 1,
      "currency": "CLP" | "UF" | "USD" | "EUR",
      "price": 0,
      "withIva": false
    }
  ]
}`,
  });

  for (const img of Array.isArray(images) ? images : []) {
    const raw = String(img?.base64 || '');
    const base64Data = raw.includes(',') ? raw.split(',')[1] : raw;
    if (!base64Data) continue;
    parts.push({
      inlineData: {
        mimeType: img.mimeType || 'image/jpeg',
        data: base64Data,
      },
    });
  }

  const hasTextHint = Boolean(textHint && String(textHint).trim());
  const hasImages = parts.some((pt) => Boolean(pt.inlineData));
  if (!hasImages && !hasTextHint) {
    throw new Error('No se recibieron imágenes ni texto para analizar.');
  }

  const errors = [];

  for (let i = 0; i < VISION_MODELS.length; i++) {
    const model = VISION_MODELS[i];
    try {
      const rawQuote = await callModelOnce(model, apiKey, parts, systemInstruction);
      return normalizeExtractedQuote(rawQuote, knownCategories);
    } catch (err) {
      console.error(`Error/Excepción Gemini (${model}):`, err.message || err);
      errors.push(err.message || String(err));

      if (err.status === 503) {
        await sleep(1200);
        try {
          const retryQuote = await callModelOnce(model, apiKey, parts, systemInstruction);
          return normalizeExtractedQuote(retryQuote, knownCategories);
        } catch (retryErr) {
          errors.push(`(reintento ${model}) ${retryErr.message || retryErr}`);
        }
      }
    }
  }

  throw new Error(`Gemini no pudo leer este archivo en este momento: ${errors.join(' | ')}`);
}

app.use((err, _req, res, next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'El archivo o proyecto supera el límite de tamaño permitido por el servidor (50 MB).',
    });
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'JSON inválido en la petición.' });
  }
  next(err);
});

app.get('/api/health', async (_req, res) => {
  let dbOk = false;
  if (pool) {
    try {
      await ensureTable();
      await pool.query('SELECT 1');
      dbOk = true;
    } catch (err) {
      console.error('Healthcheck DB falló:', err.message);
    }
  }
  res.json({
    ok: true,
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    hasDb: Boolean(pool),
    dbConnected: dbOk,
    models: VISION_MODELS,
  });
});

app.get('/api/proyectos', async (_req, res) => {
  try {
    if (pool) {
      await ensureTable();
      const { rows } = await pool.query('SELECT data FROM proyectos ORDER BY year DESC NULLS LAST, name ASC');
      return res.json(rows.map((r) => r.data));
    }
    return res.json([...memoryProjects.values()]);
  } catch (err) {
    console.error('GET /api/proyectos error:', err);
    res.status(500).json({ error: err.message || 'Error al obtener proyectos' });
  }
});

app.put('/api/proyectos/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const payload = { ...(req.body || {}), id };
    const year = Number(payload.year) || new Date().getFullYear();
    const name = String(payload.name || '');

    if (pool) {
      await ensureTable();
      await pool.query(
        `INSERT INTO proyectos (id, year, name, data, updated_at)
         VALUES ($1, $2, $3, $4::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE
         SET year = EXCLUDED.year,
             name = EXCLUDED.name,
             data = EXCLUDED.data,
             updated_at = NOW()`,
        [id, year, name, JSON.stringify(payload)]
      );
    } else {
      memoryProjects.set(id, payload);
    }

    res.json(payload);
  } catch (err) {
    console.error('PUT /api/proyectos/:id error:', err);
    res.status(500).json({ error: err.message || 'Error al guardar proyecto' });
  }
});

app.delete('/api/proyectos/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (pool) {
      await ensureTable();
      await pool.query('DELETE FROM proyectos WHERE id = $1', [id]);
    } else {
      memoryProjects.delete(id);
    }
    res.json({ ok: true, id });
  } catch (err) {
    console.error('DELETE /api/proyectos/:id error:', err);
    res.status(500).json({ error: err.message || 'Error al eliminar proyecto' });
  }
});

app.post('/api/leer-cotizacion-visual', async (req, res) => {
  try {
    const { images, textHint, knownCategories } = req.body || {};
    const hasImages = Array.isArray(images) && images.length > 0;
    const hasText = typeof textHint === 'string' && textHint.trim().length > 0;
    if (!hasImages && !hasText) {
      return res.status(400).json({ error: 'No se recibieron imágenes ni texto para analizar.' });
    }
    const result = await extractQuoteWithGemini(images, textHint, knownCategories);
    res.json(result);
  } catch (err) {
    console.error('POST /api/leer-cotizacion-visual error:', err);
    res.status(500).json({ error: err.message || 'Error al procesar cotización' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
