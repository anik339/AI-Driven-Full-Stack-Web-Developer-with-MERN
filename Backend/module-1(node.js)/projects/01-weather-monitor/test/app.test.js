// Integration test: create a reading and see that an alert is generated.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {createApp, domain} = require('../server');
test('weather monitoring API: stations, reading validation and alerts', async() => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'weather-api-'));
  const server = createApp(domain, {dataFile: path.join(dir, 'db.json')});
  await new Promise(resolve => server.listen(0, resolve));
  const base =`http://127.0.0.1:${server.address().port}`;
  try {
    let r = await fetch(base + '/health');
    assert.equal(r.status, 200);
    r = await fetch(base + '/api/stations');
    assert.equal((await r.json()).items.length, 2);
    r = await fetch(base + '/api/readings', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({stationId: 'st-1', temperature: 37, humidity: 55})
    });
    assert.equal(r.status, 201);
    assert.equal((await r.json()).alert, true);
    r = await fetch(base + '/api/alerts');
    assert.equal((await r.json()).total, 1);
    r = await fetch(base + '/api/readings', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({stationId: 'not-found', temperature: 1, humidity: 1})
    });
    assert.equal(r.status, 400);
  } finally {
    await new Promise(resolve => server.close(resolve));
    await fs.rm(dir, {recursive: true, force: true});
  }
});
