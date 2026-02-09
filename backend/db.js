require('dotenv').config();
const { MongoClient } = require('mongodb');

let cachedDb = null;

async function connectToDatabase() {
  if (cachedDb) {
    return cachedDb;
  }

  // Ensure you add MONGODB_URI to your .env file or Netlify Environment Variables
  // Example: mongodb+srv://<user>:<password>@cluster0.mongodb.net/?retryWrites=true&w=majority
  const client = await MongoClient.connect(process.env.MONGODB_URI);

  // Connect to specific database (or default if not specified)
  const db = client.db(process.env.DB_NAME || 'car_rental_db');
  cachedDb = db;
  return db;
}

module.exports = connectToDatabase;