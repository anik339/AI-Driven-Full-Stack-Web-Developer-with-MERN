// Lesson 10: HTTP Methods GET POST PUT DELETE
// Run: npm run express:lesson:10
// বাংলা: express.json(), CRUD route, validate body, ID।
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON body
const notes = new Map([[1, { id: 1, text: 'Learn Express' }]]);
app.get('/notes', (req, res) => res.json([...notes.values()]));
app.post('/notes', (req, res) => {
  if (typeof req.body?.text !== 'string' || !req.body.text.trim()) return res.status(400).json({ error: 'text required' });
  const id = Math.max(0, ...notes.keys()) + 1;
  const note = { id, text: req.body.text.trim() };
  notes.set(id, note);
  res.status(201).json(note);
});
app.put('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!notes.has(id)) return res.status(404).json({ error: 'Not found' });
  if (typeof req.body?.text !== 'string' || !req.body.text.trim()) return res.status(400).json({ error: 'text required' });
  const note = { id, text: req.body.text.trim() };
  notes.set(id, note);
  res.json(note);
});
app.delete('/notes/:id', (req, res) => notes.delete(Number(req.params.id)) ? res.status(204).end() : res.status(404).json({ error: 'Not found' }));
app.get('/', (req, res) => res.send('Try /notes'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4310;
  app.listen(port, () => console.log('Lesson 10: http://localhost:' + port));
}
module.exports = app;
