// Start the Student Directory API.
require('dotenv').config(); // Load environment variables.
const { connectDatabase, closeDatabase } = require('./src/db'); // Database lifecycle helpers.
const { createApp } = require('./src/app'); // Express application factory.

async function start() { // Connect before listening for requests.
  const db = await connectDatabase(process.env.MONGODB_URI); // Open MongoDB connection.
  const app = createApp(db); // Inject connected database.
  const server = app.listen(Number(process.env.PORT) || 4601, () => console.log('Student API ready on port', process.env.PORT || 4601)); // Start HTTP server.
  const shutdown = async () => {
    server.close();
    await closeDatabase();
    process.exit(0);
  }; // Graceful shutdown.
  process.on('SIGINT', shutdown); // Handle Ctrl+C.
  process.on('SIGTERM', shutdown); // Handle deployment shutdown.
}
start().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // Report startup failure.
