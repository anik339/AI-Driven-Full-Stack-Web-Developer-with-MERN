// Native MongoDB connection module.
const { MongoClient } = require('mongodb'); // Official MongoDB Node.js driver.
let client; // Keep one reusable client for connection pooling.

async function connectDatabase(uri) { // Connect once during application startup.
  if (!uri) throw new Error('MONGODB_URI is required'); // Fail early when configuration is missing.
  client = new MongoClient(uri); // Create the client; it manages a connection pool.
  await client.connect(); // Wait until MongoDB is reachable.
  return client.db(); // Return the database selected in the URI.
}
function getClient() { // Expose the connected client for clean shutdown.
  if (!client) throw new Error('Database has not connected'); // Guard against early access.
  return client;
}
async function closeDatabase() { // Close the pool when the process stops.
  if (client) await client.close();
}
module.exports = { connectDatabase, getClient, closeDatabase };
