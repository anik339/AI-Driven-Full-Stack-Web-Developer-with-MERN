// Seed inventory products for this project.
require('dotenv').config(); // Load connection URI.
const mongoose = require('mongoose'); // ODM.
const Product = require('./src/models/Product'); // Product model.
async function seed() { // Seed routine.
  await mongoose.connect(process.env.MONGODB_URI); // Connect.
  await Product.deleteMany({}); // Reset only this project's products.
  await Product.insertMany([
    { sku: 'KB-101', name: 'Wireless Keyboard', category: 'Electronics', price: 1800, stock: 12 },
    { sku: 'MS-102', name: 'Wireless Mouse', category: 'Electronics', price: 950, stock: 4 },
    { sku: 'BK-201', name: 'MongoDB Guide', category: 'Books', price: 650, stock: 8 },
    { sku: 'HD-301', name: 'USB Headphones', category: 'Electronics', price: 1250, stock: 0 }
  ]); // Insert sample inventory.
  console.log('Inventory seed complete:', await Product.countDocuments({})); // Confirm.
}
seed().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect()); // Always disconnect.
