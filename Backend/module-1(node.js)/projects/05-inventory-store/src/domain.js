// Inventory store — order placement এবং stock-এর business rules এখানে।
const {fail, id, now, text, integer, pageOf} = require('./http');
const seed = require('../data/seed.json');
module.exports = {name: 'inventory-store', seed, async handle({method, parts, query, body, store}) {
    // Decode URL segments; identify the resource and optional record ID.
    const [name, recordId, action] = parts;
    if (name === 'products' && method === 'GET') {
      const {products} = await store.read();
      if (recordId) {
        const product = products.find(p => p.id === recordId);
        if (!product) fail(404, 'Product not found');
        return {data: product};
      }
      let list = products;
      if (query.get('lowStock') === 'true') list = list.filter(p => p.stock < 5);
      return {data: pageOf(list, query)};
    }
    if (name === 'products' && recordId && action === 'restock' && method === 'POST') return store.update(state => {
      const product = state.products.find(p => p.id === recordId);
      if (!product) fail(404, 'Product not found');
      const qty = integer(body.quantity, 'quantity', 1, 10000);
      product.stock += qty;
      return {data: product};
    });
    if (name === 'orders' && method === 'GET') {
      const {orders} = await store.read();
      if (recordId) {
        // Keep the unit price on the order so later product price changes do not rewrite sales history.
        const order = orders.find(o => o.id === recordId);
        if (!order) fail(404, 'Order not found');
        return {data: order};
      }
      return {data: pageOf([...orders].reverse(), query)};
    }
    if (name === 'orders' && method === 'POST' && !recordId) return store.update(state => {
      const product = state.products.find(p => p.id === body.productId);
      if (!product) fail(400, 'Valid productId required');
      const quantity = integer(body.quantity, 'quantity', 1, 100);
      // Reject the order before changing stock; otherwise inventory could become negative.
      if (product.stock < quantity) fail(409, 'Insufficient stock');
      const customer = text(body.customer, 'customer', 2, 100);
      const order = {
        id: id('order'),
        customer,
        items: [{productId: product.id, name: product.name, unitPriceCents: product.priceCents, quantity}],
        totalCents: product.priceCents * quantity,
        createdAt: now()
      };
      // Inventory reduction and order recording happen in ONE store mutation.
      product.stock -= quantity;
      state.orders.push(order);
      return {status: 201, data: order};
    });
    if (name === 'summary' && method === 'GET') {
      const {products, orders} = await store.read();
      return {data: {
          products: products.length,
          orders: orders.length,
          totalUnits: products.reduce((s, p) => s + p.stock, 0),
          salesCents: orders.reduce((s, o) => s + o.totalCents, 0)
        }};
    }
    fail(404, 'Unknown API route');
  }};
