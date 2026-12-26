import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { selectProducts, summarize, stockStatus, makeCSV } from '../js/ui.js';
import { createServer } from '../server.js';

const products = [
  {_id: '000000000000000000000001', name: 'Mouse', sku: 'MS-1', category: 'Electronics', stock: 4, price: 950, active: true},
  {_id: '000000000000000000000002', name: 'Book', sku: 'BK-1', category: 'Books', stock: 8, price: 650, active: true},
  {_id: '000000000000000000000003', name: 'Hidden', sku: 'HD-1', category: 'Books', stock: 0, price: 10, active: false}
];
test('summary uses stock * price and excludes inactive low stock', () => assert.deepEqual(summarize(products), {count: 3, units: 12, value: 9000, low: 1}));
test('filters search, category, status and sort', () => {
  assert.equal(selectProducts(products, {search: 'ms-1', category: '', status: 'low', sort: 'name'})[0].name, 'Mouse');
  assert.equal(selectProducts(products, {search: '', category: 'Books', status: 'active', sort: 'stock'}).length, 1);
  assert.equal(stockStatus(products[2]), 'inactive');
});
test('CSV handles formulas, double quotes and commas', () => {
  assert.ok(makeCSV([{...products[0], name: '=1+1', category: 'A,"B"'}]).includes('"\'=1+1"'));
  assert.ok(makeCSV([{...products[0], category: 'A,"B"'}]).includes('"A,""B"""'));
});
const listen = server => new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
const close = server => new Promise(resolve => server.close(resolve));
test('static assets, API forwarding, write protection and unavailable backend', async t => {
  const backend = http.createServer((req, res) => {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      if (req.method === 'DELETE') {
        res.writeHead(204);
        return res.end();
      }
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({data: {method: req.method, path: req.url, body}}));
    });
  });
  const apiPort = await listen(backend), client = createServer({apiPort}), port = await listen(client);
  t.after(async() => {
    await close(client);
    if (backend.listening) await close(backend);
  });
  const base = 'http://127.0.0.1:' + port;
  assert.match(await (await fetch(base)).text(), /Inventory overview/);
  assert.equal((await fetch(base + '/package.json')).status, 404);
  assert.equal((await fetch(base + '/api/products/low-stock?threshold=5')).status, 200);
  const productId = products[0]._id;
  const patch = await fetch(base + '/api/products/' + productId + '/stock', {method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: '{"change":2}'});
  assert.equal((await patch.json()).data.body, '{"change":2}');
  assert.equal((await fetch(base + '/api/products', {method: 'POST', headers: {Origin: 'https://example.org', 'Content-Type': 'application/json'}, body: '{}'})).status, 403);
  assert.equal((await fetch(base + '/api/products', {method: 'POST', body: 'x'})).status, 415);
  assert.equal((await fetch(base + '/api/products/' + productId, {method: 'DELETE'})).status, 204);
  await close(backend);
  assert.equal((await fetch(base + '/api/products')).status, 502);
});
