const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { createApp } = require('../src/app');
const { TaskRepository } = require('../src/repositories/task-repository');

async function withApi(callback) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'taskflow-api-'));
  const repo = new TaskRepository(path.join(dir, 'tasks.json'));
  const app = createApp(repo);
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  async function request(method, path, data, headers = {}) {
    const response = await fetch(`${base}${path}`, { method,
      headers: { ...(data !== undefined ? { 'Content-Type': 'application/json' } : {}), ...headers },
      ...(data !== undefined ? { body: JSON.stringify(data) } : {}) });
    return { response, body: response.status === 204 ? null : await response.json() };
  }
  try {
    await callback({ base, request, repo });
  }
  finally {
    await new Promise((resolve) => server.close(resolve));
    await fs.rm(dir, { recursive: true, force: true });
  }
}

test('GET /api/health returns 200 with status ok', async () => withApi(async ({ request }) => {
  const { response, body } = await request('GET', '/api/health');
  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
}));
test('GET / returns working HTML dashboard', async () => withApi(async ({ base }) => {
  const response = await fetch(base);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /TaskFlow/);
}));
test('POST /api/tasks creates record with 201 + Location header', async () => withApi(async ({ request }) => {
  const { response, body } = await request('POST', '/api/tasks', { title: 'Build Task Manager', priority: 'high' });
  assert.equal(response.status, 201);
  assert.equal(body.data.title, 'Build Task Manager');
  assert.match(response.headers.get('location'), /^\/api\/tasks\//);
}));
test('GET /api/tasks lists records and GET /:id fetches one', async () => withApi(async ({ request }) => {
  const created = await request('POST', '/api/tasks', { title: 'Read and list tasks' });
  const listed = await request('GET', '/api/tasks');
  assert.equal(listed.body.meta.total, 1);
  const item = await request('GET', `/api/tasks/${created.body.data.id}`);
  assert.equal(item.body.data.title, 'Read and list tasks');
}));
test('PATCH updates status without discarding title', async () => withApi(async ({ request }) => {
  const created = await request('POST', '/api/tasks', { title: 'Original title' });
  const updated = await request('PATCH', `/api/tasks/${created.body.data.id}`, { status: 'done' });
  assert.equal(updated.response.status, 200);
  assert.equal(updated.body.data.status, 'done');
  assert.equal(updated.body.data.title, 'Original title');
}));
test('DELETE responds 204 and subsequent GET is 404', async () => withApi(async ({ request }) => {
  const created = await request('POST', '/api/tasks', { title: 'Remove old task' });
  const deleted = await request('DELETE', `/api/tasks/${created.body.data.id}`);
  assert.equal(deleted.response.status, 204);
  const missing = await request('GET', `/api/tasks/${created.body.data.id}`);
  assert.equal(missing.response.status, 404);
  assert.equal(missing.body.error.code, 'TASK_NOT_FOUND');
}));
test('invalid input returns 400 validation error', async () => withApi(async ({ request }) => {
  const invalid = await request('POST', '/api/tasks', { title: 'A', status: 'invalid' });
  assert.equal(invalid.response.status, 400);
  assert.equal(invalid.body.error.code, 'VALIDATION_ERROR');
}));
test('invalid JSON is mapped to controlled 400 error', async () => withApi(async ({ base }) => {
  const response = await fetch(`${base}/api/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, 'INVALID_JSON');
}));
test('unknown API route returns JSON 404', async () => withApi(async ({ request }) => {
  const result = await request('GET', '/api/unknown');
  assert.equal(result.response.status, 404);
  assert.equal(result.body.error.code, 'ROUTE_NOT_FOUND');
}));
test('filtering/pagination/stats work via HTTP', async () => withApi(async ({ request }) => {
  await request('POST', '/api/tasks', { title: 'Task Alpha', priority: 'high', status: 'done' });
  await request('POST', '/api/tasks', { title: 'Task Beta', priority: 'low' });
  const filtered = await request('GET', '/api/tasks?priority=high&limit=1');
  assert.equal(filtered.body.meta.total, 1);
  const stats = await request('GET', '/api/tasks/stats');
  assert.equal(stats.body.data.total, 2);
  assert.equal(stats.body.data.done, 1);
}));
test('security headers and request ID present', async () => withApi(async ({ request }) => {
  const { response } = await request('GET', '/api/health');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(response.headers.get('x-request-id'));
}));
