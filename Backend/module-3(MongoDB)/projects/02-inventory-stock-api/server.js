// Start inventory API after MongoDB connection succeeds.
require('dotenv').config(); // Load .env values.
const mongoose = require('mongoose'); // MongoDB ODM.
const app = require('./src/app'); // Express application.
async function start() { // Startup routine.
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required'); // Check configuration.
  await mongoose.connect(process.env.MONGODB_URI); // Connect before serving requests.
  const port = Number(process.env.PORT) || 4602; // Configurable port.
  app.listen(port, () => console.log(`Inventory API listening on ${port}`)); // Start server.
}
start().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // Fail safely.
