// Express application — request থেকে validation, store update ও response পর্যন্ত এই file-এ দেখুন।
const express = require('express');
const path = require('node:path');
const {ApiError, storeFor, setup, str, integer, idFor, pagination, finish} = require('../../_shared/core');
const SEED = {services: [{id: 1, name: 'Career Consultation', minutes: 30}, {id: 2, name: 'Code Review', minutes: 45}], appointments: []};
// Construct the app separately from server startup so tests can create an isolated instance.
function createApp(opts = {}) {
  const app = express();
  setup(app);
  const store = storeFor(path.join(__dirname, '../data/db.json'), SEED, opts);
  // Health route checks whether the HTTP application responds.
  app.get('/api/health', (req, res) => res.json({status: 'ok', service: 'bookings'}));
  app.get('/api/services', (req, res) => res.json(store.read().services));
  app.get('/api/appointments', (req, res) => res.json(pagination(store.read().appointments, req.query)));
  app.get('/api/availability', (req, res) => {
    const id = integer(req.query.serviceId, 'serviceId'), startsAt = str(req.query.startsAt, 'startsAt', 10, 50);
    const t = new Date(startsAt);
    if (!Number.isFinite(t.getTime())) throw new ApiError(400, 'Valid ISO datetime required');
    const data = store.read();
    const service = data.services.find(s => s.id === id);
    if (!service) throw new ApiError(404, 'Service not found');
    const end = t.getTime() + service.minutes * 60000;
    const free = !data.appointments.some(a => a.status === 'booked' && a.serviceId === id && t.getTime() < new Date(a.startsAt).getTime() + service.minutes * 60000 && end > new Date(a.startsAt).getTime());
    res.json({serviceId: id, startsAt: t.toISOString(), available: free});
  });
  // Write endpoint: validate the request before persisting changes.
  app.post('/api/appointments', (req, res) => {
    const customer = str(req.body?.customer, 'customer', 2, 80), serviceId = integer(req.body?.serviceId, 'serviceId');
    const startsAt = str(req.body?.startsAt, 'startsAt', 10, 50);
    const when = new Date(startsAt);
    if (!Number.isFinite(when.getTime())) throw new ApiError(400, 'Valid ISO datetime required');
    if (when.getTime() <= Date.now()) throw new ApiError(400, 'Appointment must be in the future');
    const item = store.update(data => {
      const service = data.services.find(s => s.id === serviceId);
      if (!service) throw new ApiError(404, 'Service not found');
      const start = when.getTime(), end = start + service.minutes * 60000;
      const clash = data.appointments.some(a => a.status === 'booked' && a.serviceId === serviceId && start < new Date(a.startsAt).getTime() + service.minutes * 60000 && end > new Date(a.startsAt).getTime());
      if (clash) throw new ApiError(409, 'Time slot already booked');
      const appointment = {
        id: idFor(data.appointments),
        customer,
        serviceId,
        startsAt: when.toISOString(),
        status: 'booked',
        createdAt: new Date().toISOString()
      };
      data.appointments.push(appointment);
      return appointment;
    });
    res.status(201).json(item);
  });
  // Partial update: only modify the fields supported by this route.
  app.patch('/api/appointments/:id/cancel', (req, res) => {
    const id = integer(req.params.id, 'id');
    const item = store.update(data => {
      const a = data.appointments.find(x => x.id === id);
      if (!a) throw new ApiError(404, 'Appointment not found');
      if (a.status === 'cancelled') throw new ApiError(409, 'Already cancelled');
      a.status = 'cancelled';
      return a;
    });
    res.json(item);
  });
  // Derive report values from stored records rather than manually maintained counters.
  app.get('/api/analytics', (req, res) => {
    const all = store.read().appointments;
    res.json({
      total: all.length,
      booked: all.filter(a => a.status === 'booked').length,
      cancelled: all.filter(a => a.status === 'cancelled').length
    });
  });
  finish(app, path.join(__dirname, '../public'));
  return app;
}
module.exports = {createApp};
