const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const mongoUri = process.env.MONGO_URI || 'mongodb://mongo:27017/demo_db';
const dbName = process.env.MONGO_DB || 'demo_db';
let db;

async function connect() {
  const client = new MongoClient(mongoUri);
  await client.connect();
  db = client.db(dbName);
  console.log('Connected to MongoDB');
}
connect().catch(err => {
  console.error('MongoDB failed:', err);
  process.exit(1);
});

app.get('/api/notes', async (req, res) => {
  const notes = await db.collection('notes').find().toArray();
  res.json(notes);
});

app.post('/api/notes', async (req, res) => {
  const result = await db.collection('notes').insertOne(req.body);
  res.json({ insertedId: result.insertedId });
});

app.delete('/api/notes/:id', async (req, res) => {
  const result = await db.collection('notes').deleteOne({ _id: new ObjectId(req.params.id) });
  res.json({ deletedCount: result.deletedCount });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Backend running on", port));
