// Lesson 29: Build a REST API — Part 3 (modular errors and final middleware)
// Run from Backend/: npm run express:lesson:29
const express = require('express');
const app = express();
app.use(express.json({ limit: '32kb' }));
const books = [{ id: 1, title: 'Express Basics', author: 'B. Coder' }];
let nextId = 2;

app.get('/api/books', (_req, res) => res.json({ data: books }));
app.post('/api/books', (req, res, next) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const author = typeof req.body?.author === 'string' ? req.body.author.trim() : '';
  if (title.length < 2 || author.length < 2) {
    const error = new Error('title and author are required (at least 2 characters).');
    error.status = 400;
    return next(error); // Pass the error to the final error-handling middleware.
  }
  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json({ data: book });
});

// 404 middleware must come AFTER every route that should be allowed to match.
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Error middleware has four parameters; Express identifies it by this signature.
app.use((error, _req, res, _next) => {
  const status = Number.isInteger(error.status) ? error.status : 500;
  res.status(status).json({ message: status === 500 ? 'Internal server error.' : error.message });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4329;
  app.listen(port, () => console.log(`REST API Part 3: http://localhost:${port}`));
}
module.exports = app;
