const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {createApp, domain} = require('../server');
test('notes API: create, edit, filter, delete', async() => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'notes-api-'));
  const server = createApp(domain, {dataFile: path.join(dir, 'db.json')});
  await new Promise(done => server.listen(0, done));
  const base =`http://127.0.0.1:${server.address().port}`;
  const post = (url, method, body) => fetch(base + url, {method, headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  try {
    let r = await post('/api/notes', 'POST', {title: 'Async guide', body: 'Promise and await', tags: 'js,node'});
    assert.equal(r.status, 201);
    const created = await r.json();
    r = await fetch(base + '/api/notes?tag=js');
    assert.equal((await r.json()).total, 1);
    r = await post('/api/notes/' + created.id, 'PATCH', {archived: true});
    assert.equal((await r.json()).archived, true);
    r = await fetch(base + '/api/notes?archived=true');
    assert.equal((await r.json()).total, 1);
    r = await fetch(base + '/api/notes/' + created.id, {method: 'DELETE'});
    assert.equal(r.status, 200);
    r = await fetch(base + '/api/notes/' + created.id);
    assert.equal(r.status, 404);
  } finally {
    await new Promise(done => server.close(done));
    await fs.rm(dir, {recursive: true, force: true});
  }
});
