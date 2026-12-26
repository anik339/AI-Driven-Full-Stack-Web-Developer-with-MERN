// Kanban task rules — status ও priority list থেকেই allowed values নির্ধারণ করা হয়।
const {fail, id, now, text, pageOf} = require('./http');
const seed = require('../data/seed.json');
const statuses = ['todo', 'in-progress', 'done'];
const priorities = ['low', 'medium', 'high'];
module.exports = {name: 'team-kanban', seed, async handle({method, parts, query, body, store}) {
    // Decode URL segments; identify the resource and optional record ID.
    const [name, recordId] = parts;
    if (name === 'tasks' && method === 'GET') {
      const {tasks} = await store.read();
      if (recordId) {
        const task = tasks.find(t => t.id === recordId);
        if (!task) fail(404, 'Task not found');
        return {data: task};
      }
      let list = tasks;
      if (query.get('status')) list = list.filter(t => t.status === query.get('status'));
      if (query.get('assignee')) list = list.filter(t => t.assignee.toLowerCase() === query.get('assignee').toLowerCase());
      return {data: pageOf([...list].reverse(), query)};
    }
    if (name === 'tasks' && method === 'POST' && !recordId) return store.update(state => {
      // Default priority applies only when the request does not provide one.
      const priority = body.priority || 'medium';
      if (!priorities.includes(priority)) fail(400, 'Invalid priority');
      const task = {
        id: id('task'),
        title: text(body.title, 'title', 2, 140),
        assignee: text(body.assignee || 'Unassigned', 'assignee', 2, 80),
        priority,
        status: 'todo',
        createdAt: now()
      };
      state.tasks.push(task);
      return {status: 201, data: task};
    });
    if (name === 'tasks' && method === 'PATCH' && recordId) return store.update(state => {
      const task = state.tasks.find(t => t.id === recordId);
      if (!task) fail(404, 'Task not found');
      // Validate workflow states before changing stored tasks.
      if (body.status !== undefined) {
        if (!statuses.includes(body.status)) fail(400, 'Invalid status');
        task.status = body.status;
      }
      if (body.priority !== undefined) {
        if (!priorities.includes(body.priority)) fail(400, 'Invalid priority');
        task.priority = body.priority;
      }
      if (body.title !== undefined) task.title = text(body.title, 'title', 2, 140);
      if (body.assignee !== undefined) task.assignee = text(body.assignee, 'assignee', 2, 80);
      task.updatedAt = now();
      return {data: task};
    });
    if (name === 'tasks' && method === 'DELETE' && recordId) return store.update(state => {
      const index = state.tasks.findIndex(t => t.id === recordId);
      if (index < 0) fail(404, 'Task not found');
      const [deleted] = state.tasks.splice(index, 1);
      return {data: {deleted: true, id: deleted.id}};
    });
    if (name === 'summary' && method === 'GET') {
      const {tasks} = await store.read();
      return {data: {total: tasks.length, byStatus: Object.fromEntries(statuses.map(s => [s, tasks.filter(t => t.status === s).length]))}};
    }
    fail(404, 'Unknown API route');
  }};
