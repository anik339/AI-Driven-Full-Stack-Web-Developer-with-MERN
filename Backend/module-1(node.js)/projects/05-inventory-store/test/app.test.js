const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {createApp, domain} = require('../server');
test('store API: place order, decrement stock, reject overselling, restock', async() => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'store-api-'));
  const server = createApp(domain, {dataFile: path.join(dir, 'db.json')});
  await new Promise(done => server.listen(0, done));
  const base =`http://127.0.0.1:${server.address().port}`;
  const post = (url, body) => fetch(base + url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  try {
    let r = await post('/api/orders', {productId: 'p-1', quantity: 2, customer: 'Mina'});
    assert.equal(r.status, 201);
    assert.equal((await r.json()).totalCents, 3798);
    r = await fetch(base + '/api/products/p-1');
    assert.equal((await r.json()).stock, 23);
    r = await post('/api/orders', {productId: 'p-1', quantity: 100, customer: 'Mina'});
    assert.equal(r.status, 409);
    r = await post('/api/products/p-1/restock', {quantity: 10});
    assert.equal((await r.json()).stock, 33);
    r = await fetch(base + '/api/summary');
    assert.equal((await r.json()).orders, 1);
  } finally {
    await new Promise(done => server.close(done));
    await fs.rm(dir, {recursive: true, force: true});
  }
});
