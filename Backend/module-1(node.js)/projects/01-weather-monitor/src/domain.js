// Weather readings and alerts — threshold বদলালে alert logic ও input range দুটোই পরীক্ষা করুন।
const {fail, now, id, text, integer, pageOf} = require('./http');
const seed = require('../data/seed.json');
module.exports = {name: 'weather-monitor', seed, async handle({method, parts, query, body, store}) {
    // Decode URL segments; identify the resource and optional record ID.
    const [name, recordId] = parts;
    if (name === 'stations' && method === 'GET') {
      const state = await store.read();
      if (recordId) {
        const station = state.stations.find(s => s.id === recordId);
        if (!station) fail(404, 'Station not found');
        return {data: station};
      }
      return {data: pageOf(state.stations, query)};
    }
    if (name === 'readings' && method === 'GET') {
      const state = await store.read();
      let list = state.readings;
      if (query.get('stationId')) list = list.filter(r => r.stationId === query.get('stationId'));
      return {data: pageOf([...list].reverse(), query)};
    }
    if (name === 'readings' && method === 'POST') return store.update(state => {
      const station = state.stations.find(s => s.id === body.stationId);
      if (!station) fail(400, 'Valid stationId required');
      // Convert incoming values before validation; invalid readings must not enter the store.
      const temperature = Number(body.temperature), humidity = Number(body.humidity);
      if (!Number.isFinite(temperature) || temperature < -90 || temperature > 70) fail(400, 'Temperature must be -90..70 Celsius');
      if (!Number.isFinite(humidity) || humidity < 0 || humidity > 100) fail(400, 'Humidity must be 0..100');
      // Alert is derived from the station threshold, not accepted from the client.
      const reading = {
        id: id('reading'),
        stationId: station.id,
        temperature,
        humidity,
        alert: temperature > station.thresholdC,
        createdAt: now()
      };
      state.readings.push(reading);
      return {status: 201, data: reading};
    });
    if (name === 'alerts' && method === 'GET') {
      const state = await store.read();
      return {data: pageOf([...state.readings].filter(r => r.alert).reverse(), query)};
    }
    if (name === 'summary' && method === 'GET') {
      const state = await store.read();
      return {data: {
          stations: state.stations.length,
          readings: state.readings.length,
          alerts: state.readings.filter(r => r.alert).length
        }};
    }
    fail(404, 'Unknown API route');
  }};
