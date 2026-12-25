// Sales analytics endpoints powered by aggregation pipelines.
const express = require('express'); // Express.
const Order = require('./models/Order');
require('./models/Customer');
require('./models/Product'); // Order model.
const app = express(); // Create API app.
app.use(express.json()); // Parse JSON.

app.get('/api/orders', async (req, res, next) => { // Show orders with referenced docs.
  try {
    const data = await Order.find({}).sort({ createdAt: -1 }).limit(100)
      .populate('customerId', 'name email').populate('productId', 'sku name category price').lean(); // Resolve references for API response.
    res.json({ data }); // Return enriched orders.
  } catch (error) { next(error); }
});

app.get('/api/reports/sales-by-category', async (req, res, next) => { // Aggregate revenue by product category.
  try {
    const data = await Order.aggregate([
      { $match: { status: 'paid' } }, // Only paid orders count as revenue.
      { $lookup: { from: 'products', localField: 'productId', foreignField: '_id', as: 'product' } }, // Join product collection.
      { $unwind: '$product' }, // Flatten joined product array.
      { $group: { _id: '$product.category', unitsSold: { $sum: '$quantity' }, revenue: { $sum: { $multiply: ['$quantity', '$unitPrice'] } }, averageLineValue: { $avg: { $multiply: ['$quantity', '$unitPrice'] } } } }, // Calculate metrics.
      { $sort: { revenue: -1 } } // Highest revenue first.
    ]);
    res.json({ data }); // Return category report.
  } catch (error) { next(error); }
});

app.get('/api/reports/overview', async (req, res, next) => { // Produce multiple dashboard widgets in one pipeline.
  try {
    const data = await Order.aggregate([
      { $facet: { // Independent pipelines share the same input.
        totals: [
          { $match: { status: 'paid' } }, // Paid orders only.
          { $group: { _id: null, orderCount: { $sum: 1 }, revenue: { $sum: { $multiply: ['$quantity', '$unitPrice'] } }, averageOrderValue: { $avg: { $multiply: ['$quantity', '$unitPrice'] } }, largestOrder: { $max: { $multiply: ['$quantity', '$unitPrice'] } }, smallestOrder: { $min: { $multiply: ['$quantity', '$unitPrice'] } } } }, // Summary metrics.
          { $project: { _id: 0, orderCount: 1, revenue: 1, averageOrderValue: 1, largestOrder: 1, smallestOrder: 1 } } // Shape output.
        ],
        statusCounts: [
          { $group: { _id: '$status', count: { $sum: 1 } } }, // Count by status.
          { $sort: { count: -1 } } // Most common first.
        ],
        recentOrders: [
          { $sort: { createdAt: -1 } }, // Newest first.
          { $limit: 5 }, // Keep recent list small.
          { $project: { orderNo: 1, quantity: 1, unitPrice: 1, status: 1, createdAt: 1 } } // Select output fields.
        ]
      } }
    ]);
    res.json({ data: data[0] || { totals: [], statusCounts: [], recentOrders: [] } }); // Return dashboard sections.
  } catch (error) { next(error); }
});

app.use((error, req, res, next) => { // Central error handler.
  if (error.name === 'CastError') return res.status(400).json({ message: error.message }); // Invalid ID.
  console.error(error); res.status(500).json({ message: 'Internal server error' }); // Generic error.
});
module.exports = app;

