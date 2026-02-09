const connectToDatabase = require('./db');

exports.handler = async (event, context) => {
  // Important: Allow function to return result before closing DB connection
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    const db = await connectToDatabase();
    const cars = await db.collection('cars').find({}).toArray();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cars)
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ message: error.message }) };
  }
};