// Start Helpdesk API.
require('dotenv').config(); // Load environment variables.
const mongoose = require('mongoose'); // MongoDB ODM.
const app = require('./src/app'); // Express application.
async function start() { // Startup sequence.
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required'); // Check config.
  await mongoose.connect(process.env.MONGODB_URI); // Connect before accepting traffic.
  const port = Number(process.env.PORT) || 4605; // Port.
  app.listen(port, () => console.log(`Helpdesk API listening on ${port}`)); // Listen.
}
start().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // Fail startup clearly.
