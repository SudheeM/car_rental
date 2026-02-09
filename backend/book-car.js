const connectToDatabase = require('./db');

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body);
    const db = await connectToDatabase();

    const bookingRecord = {
      ...data,
      createdAt: new Date()
    };

    const result = await db.collection('bookings').insertOne(bookingRecord);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Booking successful!",
        bookingId: result.insertedId
      })
    };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: JSON.stringify({ message: "Internal Server Error" }) };
  }
};