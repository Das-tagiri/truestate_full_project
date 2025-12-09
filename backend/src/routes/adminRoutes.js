// backend/src/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const path = require('path');
const csv = require('csv-parser');
const fs = require('fs');
const { MongoClient } = require('mongodb');

async function importCsvToMongo() {
  const csvDir = path.join(__dirname, '..', '..', 'data');
  // find first csv
  const files = fs.readdirSync(csvDir).filter(f => f.toLowerCase().endsWith('.csv'));
  if (!files.length) throw new Error('No CSV in backend/data folder');
  const filePath = path.join(csvDir, files[0]);

  // parse CSV rows
  const rows = [];
  await new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => rows.push(data))
      .on('end', resolve)
      .on('error', reject);
  });

  // connect to Mongo and insert
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI not set on server');
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db('truestate');
  const col = db.collection('sales');
  await col.deleteMany({}); // optional: clear old data
  // insert in batches
  const BATCH = 1000;
  for (let i = 0; i < rows.length; i += BATCH) {
    await col.insertMany(rows.slice(i, i + BATCH));
  }
  await client.close();
  return { inserted: rows.length };
}

router.post('/import', async (req, res) => {
  try {
    const result = await importCsvToMongo();
    res.json({ ok: true, result });
  } catch (err) {
    console.error('Import failed:', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
