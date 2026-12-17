// Lesson 28: Build a REST API — Part 2 (complete CRUD)
// Run from Backend/: npm run express:lesson:28
const express = require('express');
const app = express();
app.use(express.json());
let nextId = 3;
const books = [
  { id: 1, title: 'Learning Node.js', author: 'A. Developer' },
  { id: 2, title: 'Express Basics', author: 'B. Coder' }
];

function findBook(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: 'id must be a positive integer.' });
  req.book = books.find((book) => book.id === id);
  if (!req.book) return res.status(404).json({ message: 'Book not found.' });
  next();
}

app.get('/api/books', (_req, res) => res.json({ data: books }));
app.get('/api/books/:id', findBook, (req, res) => res.json({ data: req.book }));
app.post('/api/books', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const author = typeof req.body?.author === 'string' ? req.body.author.trim() : '';
  if (title.length < 2 || author.length < 2) return res.status(400).json({ message: 'title and author must contain at least 2 characters.' });
  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json({ data: book });
});
app.patch('/api/books/:id', findBook, (req, res) => {
  const allowed = ['title', 'author'];
  if (Object.keys(req.body || {}).some((key) => !allowed.includes(key))) {
    return res.status(400).json({ message: 'Only title and author can be updated.' });
  }
  for (const key of allowed) {
    if (key in req.body) {
      if (typeof req.body[key] !== 'string' || req.body[key].trim().length < 2) {
        return res.status(400).json({ message: `${key} must contain at least 2 characters.` });
      }
      req.book[key] = req.body[key].trim();
    }
  }
  res.json({ data: req.book });
});
app.delete('/api/books/:id', findBook, (req, res) => {
  const index = books.findIndex((book) => book.id === req.book.id);
  books.splice(index, 1);
  res.status(200).json({ message: 'Book deleted.' });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4328;
  app.listen(port, () => console.log(`REST API Part 2: http://localhost:${port}`));
}
module.exports = app;
