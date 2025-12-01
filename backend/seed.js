const fs = require('fs');
const { MongoClient } = require('mongodb');
const mongoUri = process.env.MONGO_URI || 'mongodb://mongo:27017/demo_db';
const dbName = process.env.MONGO_DB || 'demo_db';

async function main() {
  const client = new MongoClient(mongoUri);
  await client.connect();
  const db = client.db(dbName);
  const data = JSON.parse(fs.readFileSync('seed.json', 'utf8'));
  await db.collection('notes').deleteMany({});
  await db.collection('notes').insertMany(data.notes);
  console.log("Seeded notes");
  await client.close();
}
main().catch(console.error);
