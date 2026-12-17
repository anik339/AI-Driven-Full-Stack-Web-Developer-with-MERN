// Problem 58: Create Book API
// Run from Backend/: npm run express:problem:58
const express = require('express');
const app = express();
app.use(express.json());
const books = [{ id: 1, title: 'Node Basics' }, { id: 2, title: 'JavaScript Basics' }];
app.post('/api/books', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (title.length < 2) return res.status(400).json({ error: 'title is required' });
  const book = { id: 3, title };
  books.push(book);
  res.status(201).json(book);
});
if (require.main === module) app.listen(Number(process.env.PORT) || 4558);
module.exports = app;
