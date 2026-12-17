// Integration tests for the Course Library API.
// Run: npm test (from Backend/) or npm test (inside this project folder).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { createApp } = require('./src/app');

async function startTestServer(t) {
  const uploadDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'course-library-test-'));
  const app = createApp({ uploadDirectory });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(uploadDirectory, { recursive: true, force: true });
  });
  return baseUrl;
}

test('health endpoint returns service status', async (t) => {
  const baseUrl = await startTestServer(t);
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok', service: 'Course Library API' });
});

test('course API supports list, create, update and delete', async (t) => {
  const baseUrl = await startTestServer(t);
  const listResponse = await fetch(`${baseUrl}/api/courses`);
  const list = await listResponse.json();
  assert.equal(list.count, 3);

  const createResponse = await fetch(`${baseUrl}/api/courses`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: 'JavaScript Essentials', instructor: 'Sam Learner', level: 'Beginner' })
  });
  assert.equal(createResponse.status, 201);
  const created = (await createResponse.json()).data;
  assert.equal(created.title, 'JavaScript Essentials');

  const updateResponse = await fetch(`${baseUrl}/api/courses/${created.id}`, {
    method: 'PATCH', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ level: 'Intermediate' })
  });
  assert.equal(updateResponse.status, 200);
  assert.equal((await updateResponse.json()).data.level, 'Intermediate');

  const deleteResponse = await fetch(`${baseUrl}/api/courses/${created.id}`, { method: 'DELETE' });
  assert.equal(deleteResponse.status, 200);
  assert.equal((await deleteResponse.json()).message, 'Course deleted.');
});

test('invalid course input returns HTTP 400', async (t) => {
  const baseUrl = await startTestServer(t);
  const response = await fetch(`${baseUrl}/api/courses`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: 'x', instructor: '' })
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).message, /title/);
});

test('unknown route returns a JSON 404 response', async (t) => {
  const baseUrl = await startTestServer(t);
  const response = await fetch(`${baseUrl}/api/does-not-exist`);
  assert.equal(response.status, 404);
  assert.equal((await response.json()).error, 'Not Found');
});

test('signed demo cookie can be set, read and cleared', async (t) => {
  const baseUrl = await startTestServer(t);
  const setResponse = await fetch(`${baseUrl}/api/session/demo`, { method: 'POST' });
  assert.equal(setResponse.status, 200);
  const setCookie = setResponse.headers.get('set-cookie');
  assert.ok(setCookie.includes('learning_session='));
  assert.match(setCookie, /HttpOnly/i);
  const cookiePair = setCookie.split(';')[0];

  const readResponse = await fetch(`${baseUrl}/api/session`, { headers: { cookie: cookiePair } });
  assert.deepEqual(await readResponse.json(), { authenticated: true, sessionType: 'learning-demo' });

  const clearResponse = await fetch(`${baseUrl}/api/session`, { method: 'DELETE', headers: { cookie: cookiePair } });
  assert.equal(clearResponse.status, 200);
});

test('Multer accepts a permitted multipart image and serves it from uploads', async (t) => {
  const baseUrl = await startTestServer(t);
  const form = new FormData();
  form.append('file', new Blob(['small demo image bytes'], { type: 'image/png' }), 'sample.png');
  const response = await fetch(`${baseUrl}/api/uploads`, { method: 'POST', body: form });
  assert.equal(response.status, 201);
  const result = await response.json();
  assert.match(result.file.url, /^\/uploads\//);
  const fileResponse = await fetch(`${baseUrl}${result.file.url}`);
  assert.equal(fileResponse.status, 200);
  assert.equal(await fileResponse.text(), 'small demo image bytes');
});

test('Multer rejects an unsupported file type', async (t) => {
  const baseUrl = await startTestServer(t);
  const form = new FormData();
  form.append('file', new Blob(['not an image'], { type: 'text/plain' }), 'notes.txt');
  const response = await fetch(`${baseUrl}/api/uploads`, { method: 'POST', body: form });
  assert.equal(response.status, 415);
  assert.match((await response.json()).message, /JPG, PNG or WEBP/);
});
