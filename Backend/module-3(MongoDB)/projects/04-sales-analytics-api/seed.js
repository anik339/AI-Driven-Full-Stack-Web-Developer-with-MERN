// Seed customers, products and orders for analytics.
require('dotenv').config(); // Load config.
const mongoose = require('mongoose'); // ODM.
const Customer = require('./src/models/Customer'); // Customer model.
const Product = require('./src/models/Product'); // Product model.
const Order = require('./src/models/Order'); // Order model.

async function seed() { // Seed routine.
  await mongoose.connect(process.env.MONGODB_URI); // Connect.
  await Promise.all([Order.deleteMany({}), Product.deleteMany({}), Customer.deleteMany({})]); // Reset only this project's collections.
  const customers = await Customer.insertMany([
    { name: 'Nayeem', email: 'nayeem@example.com' }, { name: 'Nadia', email: 'nadia@example.com' }, { name: 'Rafi', email: 'rafi@example.com' }
  ]); // Insert customer documents.
  const products = await Product.insertMany([
    { sku: 'KB-101', name: 'Wireless Keyboard', category: 'Electronics', price: 1800 },
    { sku: 'MS-102', name: 'Wireless Mouse', category: 'Electronics', price: 950 },
    { sku: 'BK-201', name: 'MongoDB Guide', category: 'Books', price: 650 }
  ]); // Insert product documents.
  await Order.insertMany([
    {
      orderNo: 'ORD-1001',
      customerId: customers[0]._id,
      productId: products[0]._id,
      quantity: 2,
      unitPrice: 1800,
      status: 'paid'
    },
    {
      orderNo: 'ORD-1002',
      customerId: customers[1]._id,
      productId: products[1]._id,
      quantity: 1,
      unitPrice: 950,
      status: 'paid'
    },
    {
      orderNo: 'ORD-1003',
      customerId: customers[2]._id,
      productId: products[2]._id,
      quantity: 3,
      unitPrice: 650,
      status: 'pending'
    },
    {
      orderNo: 'ORD-1004',
      customerId: customers[0]._id,
      productId: products[0]._id,
      quantity: 1,
      unitPrice: 1750,
      status: 'paid'
    }
  ]); // Insert orders referencing customer and product IDs.
  console.log('Sales analytics sample data ready.'); // Confirm seed.
}
seed().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect()); // Close connection.
