const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createApp} = require('./src/app');
const {withServer} = require('../_shared/test-helper');
test('ticket: create, patch, comment, analytics', () => withServer(createApp, async api => {
  const created = await api('POST', '/api/tickets', {title: 'Cannot sign in', customer: 'Mina', priority: 'urgent'});
  assert.equal(created.status, 201);
  assert.equal(created.body.id, 2);
  const updated = await api('PATCH', '/api/tickets/2', {status: 'resolved', assignee: 'Tina'});
  assert.equal(updated.status, 200);
  assert.equal(updated.body.status, 'resolved');
  const comment = await api('POST', '/api/tickets/2/comments', {author: 'Tina', message: 'Issue resolved'});
  assert.equal(comment.status, 201);
  assert.equal(comment.body.message, 'Issue resolved');
  const stats = await api('GET', '/api/analytics');
  assert.equal(stats.body.resolved, 1);
}));
test('ticket: reject invalid and missing resources', () => withServer(createApp, async api => {
  assert.equal((await api('POST', '/api/tickets', {title: 'x', customer: 'a'})).status, 400);
  assert.equal((await api('GET', '/api/tickets/999')).status, 404);
}));
