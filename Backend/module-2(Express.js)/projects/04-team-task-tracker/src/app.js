// Express application — request থেকে validation, store update ও response পর্যন্ত এই file-এ দেখুন।
const express = require('express');
const path = require('node:path');
const {ApiError, storeFor, setup, str, integer, choose, idFor, pagination, finish} = require('../../_shared/core');
const SEED = {boards: [{id: 1, name: 'Backend Team'}, {id: 2, name: 'Frontend Team'}], tasks: [{
      id: 1,
      boardId: 1,
      title: 'Build Express API',
      assignee: 'Anik',
      priority: 'high',
      status: 'todo',
      createdAt: '2026-12-04T00:00:00.000Z'
    }]};
// Construct the app separately from server startup so tests can create an isolated instance.
function createApp(opts = {}) {
  const app = express();
  setup(app);
  const store = storeFor(path.join(__dirname, '../data/db.json'), SEED, opts);
  // Health route checks whether the HTTP application responds.
  app.get('/api/health', (req, res) => res.json({status: 'ok', service: 'tasks'}));
  app.get('/api/boards', (req, res) => res.json(store.read().boards));
  app.get('/api/tasks', (req, res) => {
    const status = String(req.query.status || ''), boardId = req.query.boardId?integer(req.query.boardId, 'boardId'): null;
    const tasks = store.read().tasks.filter(t => (!status || t.status === status )&&( !boardId || t.boardId === boardId));
    res.json(pagination(tasks, req.query));
  });
  // Write endpoint: validate the request before persisting changes.
  app.post('/api/tasks', (req, res) => {
    const title = str(req.body?.title, 'title', 3, 100), assignee = str(req.body?.assignee, 'assignee', 2, 70), boardId = integer(req.body?.boardId, 'boardId');
    const priority = choose(req.body?.priority || 'normal', ['low', 'normal', 'high'], 'priority');
    const task = store.update(data => {
      if (!data.boards.some(b => b.id === boardId)) throw new ApiError(404, 'Board not found');
      const t = {id: idFor(data.tasks), boardId, title, assignee, priority, status: 'todo', createdAt: new Date().toISOString()};
      data.tasks.push(t);
      return t;
    });
    res.status(201).json(task);
  });
  // Partial update: only modify the fields supported by this route.
  app.patch('/api/tasks/:id', (req, res) => {
    const id = integer(req.params.id, 'id'), status = choose(req.body?.status, ['todo', 'doing', 'done'], 'status');
    const item = store.update(data => {
      const t = data.tasks.find(x => x.id === id);
      if (!t) throw new ApiError(404, 'Task not found');
      const next = {todo: ['doing'], doing: ['todo', 'done'], done: ['doing']};
      if (!next[t.status].includes(status)) throw new ApiError(409,`Cannot transition ${t.status} to ${status}`);
      t.status = status;
      return t;
    });
    res.json(item);
  });
  app.delete('/api/tasks/:id', (req, res) => {
    const id = integer(req.params.id, 'id');
    store.update(data => {
      const ix = data.tasks.findIndex(t => t.id === id);
      if (ix < 0) throw new ApiError(404, 'Task not found');
      data.tasks.splice(ix, 1);
    });
    res.status(204).end();
  });
  // Derive report values from stored records rather than manually maintained counters.
  app.get('/api/analytics', (req, res) => {
    const tasks = store.read().tasks;
    res.json({
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      doing: tasks.filter(t => t.status === 'doing').length,
      done: tasks.filter(t => t.status === 'done').length
    });
  });
  finish(app, path.join(__dirname, '../public'));
  return app;
}
module.exports = {createApp};
