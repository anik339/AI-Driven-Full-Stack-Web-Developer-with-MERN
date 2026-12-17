// Lesson 27: Build a REST API — Part 1 (server and first endpoints)
// Run from Backend/: npm run express:lesson:27
const express = require('express');
const app = express();
app.use(express.json()); // Parse JSON before routes that read req.body.

// Temporary in-memory data: it resets whenever the server restarts.
const books = [
  { id: 1, title: 'Learning Node.js', author: 'A. Developer' },
  { id: 2, title: 'Express Basics', author: 'B. Coder' }
];

app.get('/api/books', (_req, res) => res.status(200).json({ data: books }));
app.post('/api/books', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const author = typeof req.body?.author === 'string' ? req.body.author.trim() : '';
  if (!title || !author) return res.status(400).json({ message: 'title and author are required.' });
  const newBook = { id: Math.max(0, ...books.map((book) => book.id)) + 1, title, author };
  books.push(newBook);
  res.status(201).json({ data: newBook });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4327;
  app.listen(port, () => console.log(`REST API Part 1: http://localhost:${port}`));
}
module.exports = app;
