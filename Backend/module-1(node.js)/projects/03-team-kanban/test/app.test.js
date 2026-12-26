const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {createApp, domain} = require('../server');
test('kanban API: create, move, filter, stats', async() => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'kanban-api-'));
  const server = createApp(domain, {dataFile: path.join(dir, 'db.json')});
  await new Promise(done => server.listen(0, done));
  const base =`http://127.0.0.1:${server.address().port}`;
  const request = (url, method, body) => fetch(base + url, {method, headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  try {
    let r = await request('/api/tasks', 'POST', {title: 'Test backend API', assignee: 'Mina', priority: 'high'});
    assert.equal(r.status, 201);
    const task = await r.json();
    assert.equal(task.status, 'todo');
    r = await request('/api/tasks/' + task.id, 'PATCH', {status: 'done'});
    assert.equal((await r.json()).status, 'done');
    r = await fetch(base + '/api/tasks?status=done');
    assert.equal((await r.json()).total, 1);
    r = await fetch(base + '/api/summary');
    assert.equal((await r.json()).byStatus.done, 1);
    r = await request('/api/tasks/' + task.id, 'PATCH', {status: 'invalid'});
    assert.equal(r.status, 400);
  } finally {
    await new Promise(done => server.close(done));
    await fs.rm(dir, {recursive: true, force: true});
  }
});
