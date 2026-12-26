const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createApp} = require('./src/app');
const {withServer} = require('../_shared/test-helper');
test('task: create, valid transitions, delete', () => withServer(createApp, async api => {
  const t = await api('POST', '/api/tasks', {boardId: 1, title: 'Create routes', assignee: 'Asha', priority: 'high'});
  assert.equal(t.status, 201);
  assert.equal(t.body.status, 'todo');
  assert.equal((await api('PATCH', '/api/tasks/2', {status: 'done'})).status, 409);
  const doing = await api('PATCH', '/api/tasks/2', {status: 'doing'});
  assert.equal(doing.body.status, 'doing');
  const done = await api('PATCH', '/api/tasks/2', {status: 'done'});
  assert.equal(done.body.status, 'done');
  assert.equal((await api('DELETE', '/api/tasks/2')).status, 204);
}));
test('task: reject missing board', () => withServer(createApp, async api => {
  assert.equal((await api('POST', '/api/tasks', {title: 'Test task', assignee: 'Mina', boardId: 999})).status, 404);
}));
