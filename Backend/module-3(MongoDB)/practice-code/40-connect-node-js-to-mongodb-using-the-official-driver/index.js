// Lesson 40: Connect Node.js to MongoDB using the Official Driver
// বাংলা: MongoClient, connection pooling, CRUD, close client, env variables.
// This file is a Node.js script, not a mongosh script.
// Run from module folder after npm install and setting MONGODB_URI.
const { MongoClient } = require('mongodb'); // official MongoDB Node.js driver
require('dotenv').config(); // .env থেকে secret load
const uri = process.env.MONGODB_URI; // connection string code-এ hardcode নয়
if (!uri) throw new Error('Set MONGODB_URI in your .env file'); // config validation
const client = new MongoClient(uri); // reusable client with connection pooling
async function main() { // async entry point
  try { // connection/query error ধরো
    await client.connect(); // MongoDB-তে connect
    const db = client.db('mern_learning'); // database select
    const students = db.collection('students'); // collection reference
    const count = await students.countDocuments({}); // total document count
    console.log({ database: db.databaseName, studentCount: count }); // result print
  } finally { // success/error যাই হোক
    await client.close(); // client connection cleanly close
  }
}
main().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // unhandled error report
