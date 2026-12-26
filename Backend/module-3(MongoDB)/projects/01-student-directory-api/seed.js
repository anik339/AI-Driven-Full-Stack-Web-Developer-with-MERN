// Seed the student directory with predictable practice records.
require('dotenv').config(); // Read the configured MongoDB URI.
const { MongoClient } = require('mongodb'); // Official driver.

async function seed() { // Seed routine.
  const client = new MongoClient(process.env.MONGODB_URI); // Create MongoDB client.
  try {
    await client.connect(); // Connect to MongoDB.
    const db = client.db(); // Select database from URI.
    const students = db.collection('students'); // Select students collection.
    await students.createIndex({ email: 1 }, { unique: true }); // Enforce unique email.
    await students.deleteMany({}); // Reset only this project's collection.
    await students.insertMany([
      { name: 'Nayeem', email: 'nayeem@example.com', department: 'CSE', age: 22, active: true },
      { name: 'Nadia', email: 'nadia@example.com', department: 'EEE', age: 21, active: true },
      { name: 'Rafi', email: 'rafi@example.com', department: 'CSE', age: 24, active: false },
      { name: 'Mina', email: 'mina@example.com', department: 'BBA', age: 23, active: true },
      { name: 'Sakib', email: 'sakib@example.com', department: 'CSE', age: 25, active: true }
    ]); // Insert sample records.
    console.log('Student sample data ready:', await students.countDocuments({})); // Confirm count.
  } finally {
    await client.close();
  } // Always release client.
}
seed().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // Report seed failure.
