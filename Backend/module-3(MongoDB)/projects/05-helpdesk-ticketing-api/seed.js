// Seed customers and remove old tickets/activity for this project database.
require('dotenv').config(); // Load URI.
const mongoose = require('mongoose'); // ODM.
const Customer = require('./src/models/Customer'); // Customer model.
const Ticket = require('./src/models/Ticket'); // Ticket model.
const Activity = require('./src/models/Activity'); // Activity model.
async function seed() { // Seed routine.
  await mongoose.connect(process.env.MONGODB_URI); // Connect.
  await Promise.all([Activity.deleteMany({}), Ticket.deleteMany({}), Customer.deleteMany({})]); // Reset only these project collections.
  await Customer.insertMany([
    { name: 'Nayeem Rahman', email: 'nayeem@example.com' },
    { name: 'Nadia Akter', email: 'nadia@example.com' }
  ]); // Insert customers; create tickets through the API to exercise transactions.
  console.log('Helpdesk customers ready:', await Customer.countDocuments({})); // Confirm.
}
seed().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect()); // Disconnect.
