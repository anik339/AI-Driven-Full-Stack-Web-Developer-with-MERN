const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {createApp, domain} = require('../server');
test('booking API: reserve, reject collision, cancel and rebook', async() => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'booking-api-'));
  const server = createApp(domain, {dataFile: path.join(dir, 'db.json')});
  await new Promise(done => server.listen(0, done));
  const base =`http://127.0.0.1:${server.address().port}`;
  const post = (url, body) => fetch(base + url, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  const payload = {serviceId: 'svc-1', customer: 'Mina', startsAt: '2035-05-22T10:00:00.000Z'};
  try {
    let r = await post('/api/bookings', payload);
    assert.equal(r.status, 201);
    const booking = await r.json();
    r = await post('/api/bookings', {...payload, customer: 'Other'});
    assert.equal(r.status, 409);
    r = await post(`/api/bookings/${booking.id}/cancel`, {});
    assert.equal((await r.json()).status, 'cancelled');
    r = await post('/api/bookings', payload);
    assert.equal(r.status, 201);
  } finally {
    await new Promise(done => server.close(done));
    await fs.rm(dir, {recursive: true, force: true});
  }
});
