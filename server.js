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
  const cleaned = String(val)
    .replace(/[^\d.,-]/g, '')
    .replace(/\.(?=\d{3}(?:\D|$))/g, '')
    .replace(',', '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : '';
}

function normalizeExtractedQuote(rawObj) {
  const obj = rawObj && typeof rawObj === 'object' ? rawObj : {};
  const condRaw = obj.condiciones && typeof obj.condiciones === 'object' ? obj.condiciones : {};
  const validCurrencies = ['CLP', 'UF', 'USD', 'EUR'];
  const currency = validCurrencies.includes(String(obj.currency || '').toUpperCase())
    ? String(obj.currency).toUpperCase()
    : 'CLP';

  const items = Array.isArray(obj.items)
    ? obj.items
        .filter((it) => it && typeof it === 'object')
        .map((it) => {
          const itemCur = validCurrencies.includes(String(it.currency || '').toUpperCase())
            ? String(it.currency).toUpperCase()
            : currency;
          const qtyNum = toNumberOrEmpty(it.qty);
          const priceNum = toNumberOrEmpty(it.price);
          return {
            cat: String(it.cat || obj.catSugerida || '').trim(),
            provName: String(it.provName || obj.provName || '').trim(),
            desc: String(it.desc || '').trim(),
            unit: String(it.unit || '').trim(),
            qty: qtyNum === '' || qtyNum <= 0 ? 1 : qtyNum,
            currency: itemCur,
            price: priceNum === '' ? 0 : priceNum,
            withIva: typeof it.withIva === 'boolean' ? it.withIva : Boolean(obj.withIva),
          };
        })
        .filter((it) => it.desc || it.price > 0)
    : [];

  return {
    provName: String(obj.provName || '').trim(),
    catSugerida: String(obj.catSugerida || '').trim(),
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

async function callModelOnce(model, apiKey, parts) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.1,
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
  return normalizeExtractedQuote(parsedQuote);
}

async function extractQuoteWithGemini(images, textHint = '', knownCategories = []) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Falta GEMINI_API_KEY en las variables de entorno del servidor.');
  }

  const parts = [];

  if (textHint && String(textHint).trim()) {
    parts.push({ text: `Contexto adicional: ${String(textHint).trim()}` });
  }

  const catList = Array.isArray(knownCategories) && knownCategories.length
    ? `\nCategorías preferidas disponibles: ${knownCategories.join(', ')}.`
    : '';

  parts.push({
    text: `Analiza esta cotización técnica o comercial (puede venir en español, inglés, chino u otro idioma).
Traduce al ESPAÑOL claro las descripciones de los ítems, unidades/comentarios y condiciones comerciales, PERO conserva intactos los códigos de pieza/modelo (ejemplo: 120-146-450-16ARX), normas, dimensiones, calibres, cantidades, monedas y montos.${catList}

Devuelve ÚNICAMENTE un JSON válido con esta estructura:
{
  "provName": "nombre del proveedor o vacío",
  "catSugerida": "categoría en español o vacío",
  "date": "YYYY-MM-DD o vacío",
  "currency": "CLP" | "UF" | "USD" | "EUR",
  "withIva": true | false,
  "condiciones": {
    "formaPago": "en español",
    "anticipoPct": "",
    "lugarEntrega": "en español",
    "plazoNum": "",
    "plazoUnidad": "días hábiles / meses / etc.",
    "plazoDetalle": "en español",
    "validezDias": "",
    "validezNota": "en español",
    "origen": "país o región en español",
    "arancelPct": "",
    "garantiaNum": "",
    "garantiaUnidad": "meses / años en español",
    "incluye": "en español",
    "noIncluye": "en español",
    "observaciones": "en español"
  },
  "items": [
    {
      "cat": "categoría en español",
      "provName": "proveedor si aplica",
      "desc": "descripción en español + código original si existe",
      "unit": "unidad o comentario en español",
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

  if (parts.length <= 1) {
    throw new Error('Las imágenes enviadas no contienen datos base64 válidos.');
  }

  const errors = [];

  for (let i = 0; i < VISION_MODELS.length; i++) {
    const model = VISION_MODELS[i];
    try {
      return await callModelOnce(model, apiKey, parts);
    } catch (err) {
      console.error(`Error/Excepción Gemini (${model}):`, err.message || err);
      errors.push(err.message || String(err));

      // Si es 503 (alta demanda temporal), reintenta una vez tras breve pausa antes de pasar al siguiente modelo
      if (err.status === 503) {
        await sleep(1200);
        try {
          return await callModelOnce(model, apiKey, parts);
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
    if (!Array.isArray(images) || !images.length) {
      return res.status(400).json({ error: 'No se recibieron imágenes para analizar.' });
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
