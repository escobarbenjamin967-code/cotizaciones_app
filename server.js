const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('Falta la variable de entorno DATABASE_URL');
  process.exit(1);
}

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: process.env.PGSSL === 'false' ? false : { rejectUnauthorized: false }
});

app.use(cors());
app.use(express.json({ limit: '20mb' }));

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS proyectos (
      id TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/proyectos', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT data FROM proyectos ORDER BY updated_at ASC');
    res.json(rows.map(r => r.data));
  } catch (err) {
    res.status(500).json({ error: 'Error al leer proyectos' });
  }
});

app.put('/api/proyectos/:id', async (req, res) => {
  const id = String(req.params.id || '').trim();
  const proyecto = req.body;
  if (!id || !proyecto || typeof proyecto !== 'object') {
    return res.status(400).json({ error: 'Datos inválidos' });
  }
  proyecto.id = id;
  try {
    await pool.query(
      `INSERT INTO proyectos (id, data, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (id)
       DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
      [id, JSON.stringify(proyecto)]
    );
    res.json(proyecto);
  } catch (err) {
    res.status(500).json({ error: 'Error al guardar proyecto' });
  }
});

app.delete('/api/proyectos/:id', async (req, res) => {
  const id = String(req.params.id || '').trim();
  try {
    await pool.query('DELETE FROM proyectos WHERE id = $1', [id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar proyecto' });
  }
});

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
        'Analiza esta cotización o presupuesto y responde ÚNICAMENTE con un JSON válido (sin markdown ni texto extra) con esta estructura exacta: ' +
        '{"provName":"","date":"","currency":"CLP","withIva":false,"items":[{"cat":"","desc":"","unit":"","qty":1,"price":0}]}. ' +
        'Reglas estrictas: ' +
        '1) currency debe ser "CLP", "UF", "USD" o "EUR". ' +
        '2) date en formato YYYY-MM-DD si aparece fecha de cotización, o "". ' +
        '3) NO incluyas líneas de subtotal, total, neto, IVA ni descuentos como ítems. ' +
        '4) NO uses dimensiones ni pesos de ficha técnica (como m, kg, ton) como cantidad o precio si no corresponden a la fila cotizada. ' +
        '5) Si un dato es dudoso o no aparece, usa "" para texto y 0 para precio (1 para cantidad).' +
        (textHint ? ' Contexto adicional: ' + String(textHint).slice(0, 500) : '')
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

    return res.json({
      provName: String(parsed.provName || '').trim(),
      date: String(parsed.date || '').trim(),
      currency: ['CLP', 'UF', 'USD', 'EUR'].includes(parsed.currency) ? parsed.currency : 'CLP',
      withIva: Boolean(parsed.withIva),
      items: Array.isArray(parsed.items)
        ? parsed.items.map(it => ({
            cat: String(it.cat || '').trim(),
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

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
  })
  .catch(err => {
    console.error('Error inicializando base de datos:', err);
    process.exit(1);
  });
