// Express application — request থেকে validation, store update ও response পর্যন্ত এই file-এ দেখুন।
const express = require('express');
const path = require('node:path');
const {ApiError, storeFor, setup, str, integer, idFor, pagination, finish} = require('../../_shared/core');
const SEED = {products: [{id: 1, name: 'USB-C Cable', sku: 'CAB-001', stock: 15, price: 299}, {id: 2, name: 'Wireless Mouse', sku: 'MOU-002', stock: 8, price: 1199}], orders: []};
// Construct the app separately from server startup so tests can create an isolated instance.
function createApp(opts = {}) {
  const app = express();
  setup(app);
  const store = storeFor(path.join(__dirname, '../data/db.json'), SEED, opts);
  // Health route checks whether the HTTP application responds.
  app.get('/api/health', (req, res) => res.json({status: 'ok', service: 'inventory'}));
  app.get('/api/products', (req, res) => res.json(pagination(store.read().products, req.query)));
  // Write endpoint: validate the request before persisting changes.
  app.post('/api/products', (req, res) => {
    const name = str(req.body?.name, 'name', 2, 100), sku = str(req.body?.sku, 'sku', 3, 30), stock = integer(req.body?.stock, 'stock', 0, 1000000), price = integer(req.body?.price, 'price', 1, 10000000);
    const item = store.update(data => {
      if (data.products.some(p => p.sku === sku)) throw new ApiError(409, 'SKU already exists');
      const p = {id: idFor(data.products), name, sku, stock, price};
      data.products.push(p);
      return p;
    });
    res.status(201).json(item);
  });
  // Partial update: only modify the fields supported by this route.
  app.patch('/api/products/:id/stock', (req, res) => {
    const id = integer(req.params.id, 'id'), stock = integer(req.body?.stock, 'stock', 0, 1000000);
    const p = store.update(data => {
      const product = data.products.find(x => x.id === id);
      if (!product) throw new ApiError(404, 'Product not found');
      product.stock = stock;
      return product;
    });
    res.json(p);
  });
  app.get('/api/orders', (req, res) => res.json(pagination(store.read().orders, req.query)));
  app.post('/api/orders', (req, res) => {
    const customer = str(req.body?.customer, 'customer', 2, 80), lines = req.body?.lines;
    if (!Array.isArray(lines) || lines.length === 0 || lines.length > 20) throw new ApiError(400, 'lines must contain 1–20 entries');
    const quantities = new Map();
    for (const l of lines) {
      const id = integer(l?.productId, 'productId');
      const qty = integer(l?.qty, 'qty', 1, 1000);
      quantities.set(id, (quantities.get(id) || 0 )+ qty);
    }
    const item = store.update(data => {
      let total = 0;
      const ordered = [];
      for (const [id, qty] of quantities) {
        const product = data.products.find(p => p.id === id);
        if (!product) throw new ApiError(404,`Product ${id} not found`);
        if (product.stock < qty) throw new ApiError(409,`Insufficient stock for ${product.name}`);
        ordered.push({productId: id, qty, price: product.price});
        total += qty * product.price;
      }
      for (const l of ordered) data.products.find(p => p.id === l.productId).stock -= l.qty;
      const order = {id: idFor(data.orders), customer, lines: ordered, total, status: 'placed', createdAt: new Date().toISOString()};
      data.orders.push(order);
      return order;
    });
    res.status(201).json(item);
  });
  app.patch('/api/orders/:id/cancel', (req, res) => {
    const id = integer(req.params.id, 'id');
    const order = store.update(data => {
      const o = data.orders.find(x => x.id === id);
      if (!o) throw new ApiError(404, 'Order not found');
      if (o.status === 'cancelled') throw new ApiError(409, 'Already cancelled');
      for (const l of o.lines) data.products.find(p => p.id === l.productId).stock += l.qty;
      o.status = 'cancelled';
      return o;
    });
    res.json(order);
  });
  // Derive report values from stored records rather than manually maintained counters.
  app.get('/api/analytics', (req, res) => {
    const d = store.read();
    res.json({
      products: d.products.length,
      orders: d.orders.length,
      lowStock: d.products.filter(x => x.stock < 10).length,
      activeSales: d.orders.filter(x => x.status === 'placed').reduce((sum, x) => sum + x.total, 0)
    });
  });
  finish(app, path.join(__dirname, '../public'));
  return app;
}
module.exports = {createApp};
