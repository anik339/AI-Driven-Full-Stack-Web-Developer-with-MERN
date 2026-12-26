// Booking rules — নতুন booking-এর সময় ও conflict check এখানে।
const {fail, id, now, text, pageOf} = require('./http');
const seed = require('../data/seed.json');
module.exports = {name: 'booking-scheduler', seed, async handle({method, parts, query, body, store}) {
    // Decode URL segments; identify the resource and optional record ID.
    const [name, recordId, action] = parts;
    if (name === 'services' && method === 'GET') {
      const s = await store.read();
      return {data: pageOf(s.services, query)};
    }
    if (name === 'bookings' && method === 'GET') {
      const {bookings} = await store.read();
      if (recordId) {
        const booking = bookings.find(b => b.id === recordId);
        if (!booking) fail(404, 'Booking not found');
        return {data: booking};
      }
      let list = bookings;
      if (query.get('status')) list = list.filter(b => b.status === query.get('status'));
      return {data: pageOf([...list].reverse(), query)};
    }
    if (name === 'bookings' && method === 'POST' && !recordId) return store.update(state => {
      const service = state.services.find(s => s.id === body.serviceId);
      if (!service) fail(400, 'Valid serviceId required');
      // Convert ISO time to milliseconds so the overlap comparison is numeric.
      const start = Date.parse(body.startsAt);
      if (!Number.isFinite(start) || start < Date.now()) fail(400, 'startsAt must be a future ISO date/time');
      const end = start + service.durationMinutes * 60000;
      // Overlap exists when both time intervals intersect; cancelled bookings do not block a slot.
      const conflict = state.bookings.some(b => b.serviceId === service.id && b.status === 'confirmed' && start < Date.parse(b.endsAt) && end > Date.parse(b.startsAt));
      if (conflict) fail(409, 'This service is already booked for the requested slot');
      const booking = {
        id: id('booking'),
        serviceId: service.id,
        customer: text(body.customer, 'customer', 2, 100),
        startsAt: new Date(start).toISOString(),
        endsAt: new Date(end).toISOString(),
        status: 'confirmed',
        createdAt: now()
      };
      state.bookings.push(booking);
      return {status: 201, data: booking};
    });
    if (name === 'bookings' && recordId && action === 'cancel' && method === 'POST') return store.update(state => {
      const booking = state.bookings.find(b => b.id === recordId);
      if (!booking) fail(404, 'Booking not found');
      if (booking.status === 'cancelled') fail(409, 'Booking already cancelled');
      booking.status = 'cancelled';
      booking.cancelledAt = now();
      return {data: booking};
    });
    if (name === 'summary' && method === 'GET') {
      const {bookings} = await store.read();
      return {data: {total: bookings.length, confirmed: bookings.filter(b => b.status === 'confirmed').length}};
    }
    fail(404, 'Unknown API route');
  }};
