// Express application — request থেকে validation, store update ও response পর্যন্ত এই file-এ দেখুন।
const express = require('express');
const path = require('node:path');
const {ApiError, storeFor, setup, str, integer, choose, idFor, pagination, finish} = require('../../_shared/core');
const SEED = {tickets: [{
      id: 1,
      title: 'Login is not working',
      customer: 'Asha',
      priority: 'high',
      status: 'open',
      assignee: 'Unassigned',
      comments: [],
      createdAt: '2026-12-04T00:00:00.000Z'
    }]};
// Construct the app separately from server startup so tests can create an isolated instance.
function createApp(opts = {}) {
  const app = express();
  setup(app);
  const store = storeFor(path.join(__dirname, '../data/db.json'), SEED, opts);
  // Health route checks whether the HTTP application responds.
  app.get('/api/health', (req, res) => res.json({status: 'ok', service: 'helpdesk'}));
  app.get('/api/tickets', (req, res) => {
    const q = String(req.query.q || '').toLowerCase(), status = String(req.query.status || '');
    const items = store.read().tickets.filter(t => (!status || t.status === status )&&( !q ||`${t.title} ${t.customer}`.toLowerCase().includes(q)));
    res.json(pagination(items, req.query));
  });
  app.get('/api/tickets/:id', (req, res) => {
    const t = store.read().tickets.find(x => x.id === integer(req.params.id, 'id'));
    if (!t) throw new ApiError(404, 'Ticket not found');
    res.json(t);
  });
  // Write endpoint: validate the request before persisting changes.
  app.post('/api/tickets', (req, res) => {
    const title = str(req.body?.title, 'title', 5, 120), customer = str(req.body?.customer, 'customer', 2, 70);
    const priority = choose(req.body?.priority || 'normal', ['low', 'normal', 'high', 'urgent'], 'priority');
    const item = store.update(data => {
      const t = {
        id: idFor(data.tickets),
        title,
        customer,
        priority,
        status: 'open',
        assignee: 'Unassigned',
        comments: [],
        createdAt: new Date().toISOString()
      };
      data.tickets.push(t);
      return t;
    });
    res.status(201).json(item);
  });
  // Partial update: only modify the fields supported by this route.
  app.patch('/api/tickets/:id', (req, res) => {
    const id = integer(req.params.id, 'id');
    const patch = req.body || {};
    if (Object.keys(patch).some(k => !['status', 'priority', 'assignee'].includes(k))) throw new ApiError(400, 'Only status, priority, assignee can be updated');
    const item = store.update(data => {
      const t = data.tickets.find(x => x.id === id);
      if (!t) throw new ApiError(404, 'Ticket not found');
      if ('status' in patch) t.status = choose(patch.status, ['open', 'in-progress', 'resolved'], 'status');
      if ('priority' in patch) t.priority = choose(patch.priority, ['low', 'normal', 'high', 'urgent'], 'priority');
      if ('assignee' in patch) t.assignee = str(patch.assignee, 'assignee', 2, 70);
      return t;
    });
    res.json(item);
  });
  app.post('/api/tickets/:id/comments', (req, res) => {
    const id = integer(req.params.id, 'id'), author = str(req.body?.author, 'author', 2, 60), message = str(req.body?.message, 'message', 2, 500);
    const comment = store.update(data => {
      const ticket = data.tickets.find(x => x.id === id);
      if (!ticket) throw new ApiError(404, 'Ticket not found');
      const c = {id: idFor(ticket.comments), author, message, at: new Date().toISOString()};
      ticket.comments.push(c);
      return c;
    });
    res.status(201).json(comment);
  });
  // Derive report values from stored records rather than manually maintained counters.
  app.get('/api/analytics', (req, res) => {
    const t = store.read().tickets;
    res.json({
      total: t.length,
      open: t.filter(x => x.status === 'open').length,
      resolved: t.filter(x => x.status === 'resolved').length,
      urgent: t.filter(x => x.priority === 'urgent').length
    });
  });
  finish(app, path.join(__dirname, '../public'));
  return app;
}
module.exports = {createApp};
