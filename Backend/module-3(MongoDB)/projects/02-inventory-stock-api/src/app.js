// Express API for product inventory.
const express = require('express'); // Express.
const Product = require('./models/Product'); // Mongoose model.

const app = express(); // Create app.
app.use(express.json({ limit: '20kb' })); // Parse JSON requests.

app.get('/api/products/low-stock', async (req, res, next) => { // Report products at/below threshold.
  try {
    const threshold = req.query.threshold === undefined ? 5 : Number(req.query.threshold);
    if (!Number.isInteger(threshold) || threshold < 0) return res.status(400).json({ message: "threshold must be a non-negative integer" });
    const data = await Product.find({ stock: { $lte: threshold }, active: true }).sort({ stock: 1 }).lean(); // Find low inventory.
    res.json({ data, threshold }); // Return low-stock list.
  } catch (error) {
    next(error);
  }
});

app.get('/api/products', async (req, res, next) => { // List/filter products.
  try {
    const filter = {}; // Build safe filter.
    if (typeof req.query.category === 'string') filter.category = req.query.category; // Exact category.
    if (req.query.active === 'true' || req.query.active === 'false') filter.active = req.query.active === 'true'; // Boolean active.
    const data = await Product.find(filter).select('sku name category price stock active').sort({ name: 1 }).limit(100).lean(); // Projection and sorting.
    res.json({ data, count: data.length }); // Return results.
  } catch (error) {
    next(error);
  }
});

app.post('/api/products', async (req, res, next) => { // Create product.
  try {
    const { sku, name, category, price, stock } = req.body || {}; // Allowlisted fields.
    const product = await Product.create({ sku, name, category, price, stock }); // Schema validates values.
    res.status(201).json({ data: product }); // Return created product.
  } catch (error) {
    next(error);
  }
});

app.patch('/api/products/:id', async (req, res, next) => { // Update descriptive fields.
  try {
    const allowed = ['name', 'category', 'price', 'active']; // Stock is changed through a dedicated endpoint.
    const updates = Object.fromEntries(Object.entries(req.body || {}).filter(([key]) => allowed.includes(key))); // Whitelist keys.
    if (!Object.keys(updates).length) return res.status(400).json({ message: 'No editable fields supplied' }); // Reject empty updates.
    const product = await Product.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true, runValidators: true }); // Validate update.
    if (!product) return res.status(404).json({ message: 'Product not found' }); // Handle missing.
    res.json({ data: product }); // Return updated document.
  } catch (error) {
    next(error);
  }
});

app.patch('/api/products/:id/stock', async (req, res, next) => { // Adjust inventory atomically.
  try {
    const change = Number(req.body.change); // Positive adds stock; negative removes stock.
    if (!Number.isInteger(change) || change === 0) return res.status(400).json({ message: 'change must be a non-zero integer' }); // Validate movement.
    const filter = { _id: req.params.id }; // Identify product.
    if (change < 0) filter.stock = { $gte: Math.abs(change) }; // Prevent stock from dropping below zero.
    const product = await Product.findOneAndUpdate(filter, { $inc: { stock: change } }, { new: true, runValidators: true }); // Atomic conditional increment.
    if (!product) return res.status(409).json({ message: 'Product not found or insufficient stock' }); // Handle conflict.
    res.json({ data: product }); // Return new stock.
  } catch (error) {
    next(error);
  }
});

app.delete('/api/products/:id', async (req, res, next) => { // Delete product.
  try {
    const result = await Product.findByIdAndDelete(req.params.id); // Delete by ObjectId.
    if (!result) return res.status(404).json({ message: 'Product not found' }); // Handle missing.
    res.status(204).send(); // No content on success.
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => { // Central error handler.
  if (error.code === 11000) return res.status(409).json({ message: 'SKU already exists' }); // Duplicate SKU.
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: error.message }); // Invalid input.
  console.error(error);
  res.status(500).json({ message: 'Internal server error' }); // Generic server error.
});
module.exports = app;
