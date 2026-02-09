const connectToDatabase = require('./db');

async function seed() {
  try {
    console.log("Connecting to database...");
    const db = await connectToDatabase();
    const carsCollection = db.collection('cars');

    // Check if cars already exist to prevent duplicates
    const count = await carsCollection.countDocuments();
    if (count > 0) {
      console.log('Database already has cars. Skipping seed.');
      process.exit(0);
    }

    const initialCars = [
      { make: "Toyota", model: "Camry", price: 50, createdAt: new Date() },
      { make: "Tesla", model: "Model 3", price: 120, createdAt: new Date() },
      { make: "Ford", model: "Mustang", price: 95, createdAt: new Date() },
      { make: "Honda", model: "CR-V", price: 60, createdAt: new Date() }
    ];

    await carsCollection.insertMany(initialCars);
    console.log('Success! Created "cars" collection and added initial inventory.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();