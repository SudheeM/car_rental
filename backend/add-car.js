const connectToDatabase = require('./db');

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body);

    // Basic validation
    if (!data.make || !data.model || !data.price) {
      return { statusCode: 400, body: JSON.stringify({ message: "Missing required fields" }) };
    }

    const db = await connectToDatabase();
    const newCar = {
      make: data.make,
      model: data.model,
      price: Number(data.price), // Ensure price is stored as a number
      createdAt: new Date()
    };

    const result = await db.collection('cars').insertOne(newCar);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Car added successfully!", carId: result.insertedId })
    };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: JSON.stringify({ message: "Internal Server Error" }) };
  }
};