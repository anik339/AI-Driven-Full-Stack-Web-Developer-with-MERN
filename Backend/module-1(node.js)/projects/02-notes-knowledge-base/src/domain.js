// Notes CRUD and search — note-এর field বা filter বদলাতে এই domain handler দেখুন।
const {fail, now, id, text, pageOf} = require('./http');
const seed = require('../data/seed.json');
const parseTags = raw => Array.isArray(raw)?raw.map(t => text(t, 'tag', 1, 25)).slice(0, 10): typeof raw === 'string'?raw.split(',').map(t => t.trim()).filter(Boolean).slice(0, 10): [];
module.exports = {name: 'notes-knowledge-base', seed, async handle({method, parts, query, body, store}) {
    // Decode URL segments; identify the resource and optional record ID.
    const [name, recordId, action] = parts;
    if (name === 'notes' && method === 'GET') {
      const {notes} = await store.read();
      if (recordId) {
        const note = notes.find(n => n.id === recordId);
        if (!note) fail(404, 'Note not found');
        return {data: note};
      }
      // Apply filters before pagination so result counts match the requested subset.
      let filtered = notes;
      const q = (query.get('q') || '').toLowerCase();
      if (q) filtered = filtered.filter(n => (n.title + ' ' + n.body).toLowerCase().includes(q));
      if (query.get('tag')) filtered = filtered.filter(n => n.tags.includes(query.get('tag')));
      if (query.get('archived') === 'true') filtered = filtered.filter(n => n.archived);
      if (query.get('archived') === 'false') filtered = filtered.filter(n => !n.archived);
      return {data: pageOf([...filtered].reverse(), query)};
    }
    if (name === 'notes' && method === 'POST' && !recordId) return store.update(state => {
      const note = {
        id: id('note'),
        title: text(body.title, 'title', 2, 120),
        body: text(body.body, 'body', 1, 5000),
        tags: parseTags(body.tags),
        archived: false,
        createdAt: now()
      };
      state.notes.push(note);
      return {status: 201, data: note};
    });
    if (name === 'notes' && method === 'PATCH' && recordId) return store.update(state => {
      const note = state.notes.find(n => n.id === recordId);
      if (!note) fail(404, 'Note not found');
      // PATCH only touches supplied fields; omitted fields remain unchanged.
      if (body.title !== undefined) note.title = text(body.title, 'title', 2, 120);
      if (body.body !== undefined) note.body = text(body.body, 'body', 1, 5000);
      if (body.tags !== undefined) note.tags = parseTags(body.tags);
      if (body.archived !== undefined) {
        if (typeof body.archived !== 'boolean') fail(400, 'archived must be boolean');
        note.archived = body.archived;
      }
      note.updatedAt = now();
      return {data: note};
    });
    if (name === 'notes' && method === 'DELETE' && recordId) return store.update(state => {
      const index = state.notes.findIndex(n => n.id === recordId);
      if (index < 0) fail(404, 'Note not found');
      const [removed] = state.notes.splice(index, 1);
      return {data: {deleted: true, id: removed.id}};
    });
    if (name === 'summary' && method === 'GET') {
      const {notes} = await store.read();
      return {data: {total: notes.length, archived: notes.filter(n => n.archived).length}};
    }
    fail(404, 'Unknown API route');
  }};
