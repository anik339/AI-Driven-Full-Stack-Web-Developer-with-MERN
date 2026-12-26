import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';

test('REST, JSON validation, SSR/CSR, cookie and AI limit', async t => {
  const server = createApp({ aiLimit: 1, ai: async () => ({ mode: 'test', output: 'ok' }) }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const request = (path, method = 'GET', body) => fetch(base + path, {
    method, ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  });
  assert.equal((await request('/api/health')).status, 200);
  const created = await request('/api/products', 'POST', { name: '<demo>', price: 10, category: 'Test' });
  assert.equal(created.status, 201);
  const { data } = await created.json();
  assert.equal((await request('/api/products/' + data.id)).status, 200);
  assert.equal((await request('/api/products/' + data.id, 'PATCH', { price: 12 })).status, 200);
  assert.equal((await request('/api/products', 'POST', { price: -2 })).status, 400);
  assert.match(await (await request('/demo/ssr')).text(), /&lt;demo&gt;/);
  assert.match(await (await request('/demo/csr')).text(), /csr\.js/);
  assert.match((await request('/demo/cookie', 'POST')).headers.get('set-cookie'), /HttpOnly/i);
  assert.equal((await request('/api/ai', 'POST', { task: 'summarize', text: 'x' })).status, 200);
  assert.equal((await request('/api/ai', 'POST', { task: 'summarize', text: 'x' })).status, 429);
  assert.equal((await request('/api/products/' + data.id, 'DELETE')).status, 204);
  assert.equal((await request('/api/products/' + data.id)).status, 404);
});
