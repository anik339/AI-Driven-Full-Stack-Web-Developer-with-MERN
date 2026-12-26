// Start the Blog API.
require('dotenv').config(); // Load secrets and configuration.
const mongoose = require('mongoose'); // Mongoose connection.
const app = require('./src/app'); // Express app.
async function start() { // Start only after DB is connected.
  await mongoose.connect(process.env.MONGODB_URI); // Connect MongoDB.
  const port = Number(process.env.PORT) || 4603; // Port config.
  app.listen(port, () => console.log(`Blog API listening on ${port}`)); // Listen.
}
start().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // Startup error.
