const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: path.join(__dirname, 'backend', '.env') });

const DATA_DIR = path.join(__dirname, 'data');

async function findFirstCsv(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isFile() && f.toLowerCase().endsWith('.csv')) return full;
    if (stat.isDirectory()) {
      const found = await findFirstCsv(full);
      if (found) return found;
    }
  }
  return null;
}

async function parseCsv(filePath) {
  return new Promise((resolve, reject) => {
    const rows = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', data => rows.push(data))
      .on('end', () => resolve(rows))
      .on('error', reject);
  });
}

async function main() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MONGO_URI missing in backend/.env");
    return;
  }

  const csvFile = await findFirstCsv(DATA_DIR);
  if (!csvFile) {
    console.error("No CSV file found in data/ folder.");
    return;
  }

  console.log("Found CSV:", csvFile);

  const docs = await parseCsv(csvFile);
  console.log(`Parsed ${docs.length} rows.`);

  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db("truestate");
  const collection = db.collection("sales");

  await collection.deleteMany({});
  await collection.insertMany(docs);

  console.log("Import complete!");
  client.close();
}

main().catch(console.error);
