const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createApp} = require('./src/app');
const {withServer} = require('../_shared/test-helper');
test('inventory: order reduces stock and cancel restores it', () => withServer(createApp, async api => {
  const order = await api('POST', '/api/orders', {customer: 'Anik', lines: [{productId: 1, qty: 3}]});
  assert.equal(order.status, 201);
  assert.equal(order.body.total, 897);
  const products = await api('GET', '/api/products');
  assert.equal(products.body.items[0].stock, 12);
  const cancel = await api('PATCH', '/api/orders/1/cancel');
  assert.equal(cancel.body.status, 'cancelled');
  const after = await api('GET', '/api/products');
  assert.equal(after.body.items[0].stock, 15);
  assert.equal((await api('PATCH', '/api/orders/1/cancel')).status, 409);
}));
test('inventory: prevent overselling and duplicate sku', () => withServer(createApp, async api => {
  assert.equal((await api('POST', '/api/orders', {customer: 'Asha', lines: [{productId: 2, qty: 999}]})).status, 409);
  assert.equal((await api('POST', '/api/products', {name: 'Another cable', sku: 'CAB-001', stock: 4, price: 120})).status, 409);
}));
