const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createApp} = require('./src/app');
const {withServer} = require('../_shared/test-helper');
test('booking: overlapping slot is rejected, cancelled slot can be reused', () => withServer(createApp, async api => {
  const data = {customer: 'Asha', serviceId: 1, startsAt: '2035-06-12T11:00:00.000Z'};
  const first = await api('POST', '/api/appointments', data);
  assert.equal(first.status, 201);
  assert.equal((await api('POST', '/api/appointments', {...data, customer: 'Mina', startsAt: '2035-06-12T11:15:00.000Z'})).status, 409);
  const cancel = await api('PATCH', '/api/appointments/1/cancel');
  assert.equal(cancel.body.status, 'cancelled');
  assert.equal((await api('POST', '/api/appointments', data)).status, 201);
}));
test('booking: reject invalid/past times', () => withServer(createApp, async api => {
  assert.equal((await api('POST', '/api/appointments', {customer: 'Asha', serviceId: 1, startsAt: '2020-01-01T10:00:00Z'})).status, 400);
  assert.equal((await api('POST', '/api/appointments', {customer: 'Asha', serviceId: 1, startsAt: 'not-a-date'})).status, 400);
}));
