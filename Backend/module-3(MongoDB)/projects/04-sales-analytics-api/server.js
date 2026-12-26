// Start sales analytics API.
require('dotenv').config(); // Load environment.
const mongoose = require('mongoose'); // MongoDB ODM.
const app = require('./src/app'); // Express app.
async function start() { // Startup.
  await mongoose.connect(process.env.MONGODB_URI); // Connect database.
  const port = Number(process.env.PORT) || 4604; // Port.
  app.listen(port, () => console.log(`Sales Analytics API listening on ${port}`)); // Listen.
}
start().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // Startup failure.
