const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '25mb' }));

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

async function ensureTable() {
  if (!pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS proyectos (
      id TEXT PRIMARY KEY,
      year INTEGER,
      name TEXT,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

if (pool) {
  ensureTable().catch((err) => {
    console.error('Error creando tabla proyectos:', err.message);
  });
}

const VISION_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
];

function extractJsonText(apiPayload) {
  const candidates = apiPayload?.candidates || [];
  for (const cand of candidates) {
    const parts = cand?.content?.parts || [];
    for (const part of parts) {
      if (typeof part?.text === 'string' && part.text.trim()) {
        return part.text
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
      }
    }
  }
  return '{}';
}

async function extractQuoteWithGemini(images, textHint = '') {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Falta GEMINI_API_KEY en las variables de entorno del servidor.');
  }

  const parts = [];

  if (textHint && String(textHint).trim()) {
    parts.push({ text: `Contexto adicional: ${String(textHint).trim()}` });
  }

  parts.push({
    text: `Analiza esta cotización (imágenes o páginas de PDF) y devuelve ÚNICAMENTE un JSON válido con esta estructura:
{
  "provName": "nombre del proveedor o vacío",
  "catSugerida": "categoría sugerida o vacío",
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
      "cat": "",
      "provName": "",
      "desc": "descripción del ítem",
      "unit": "unidad o comentario",
      "qty": 1,
      "currency": "CLP",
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

  const errors = [];

  for (const model of VISION_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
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
        errors.push(`(${model} HTTP ${resp.status}) ${bodyText.slice(0, 220)}`);
        continue;
      }

      const parsedApi = JSON.parse(bodyText);
      const cleanJson = extractJsonText(parsedApi);
      return JSON.parse(cleanJson);
    } catch (err) {
      errors.push(`(${model}) ${err.message || err}`);
    }
  }

  throw new Error(`Gemini no pudo leer este archivo en este momento: ${errors.join(' | ')}`);
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    hasDb: Boolean(pool),
    models: VISION_MODELS,
  });
});

app.get('/api/proyectos', async (_req, res) => {
  try {
    if (pool) {
      await ensureTable();
      const { rows } = await pool.query('SELECT data FROM proyectos');
      return res.json(rows.map((r) => r.data));
    }
    return res.json([...memoryProjects.values()]);
  } catch (err) {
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
    res.status(500).json({ error: err.message || 'Error al eliminar proyecto' });
  }
});

app.post('/api/leer-cotizacion-visual', async (req, res) => {
  try {
    const { images, textHint } = req.body || {};
    if (!Array.isArray(images) || !images.length) {
      return res.status(400).json({ error: 'No se recibieron imágenes para analizar.' });
    }
    const result = await extractQuoteWithGemini(images, textHint);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Error al procesar cotización' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
