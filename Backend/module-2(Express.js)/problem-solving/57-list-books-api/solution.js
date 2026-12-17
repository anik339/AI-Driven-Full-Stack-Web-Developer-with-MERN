// Problem 57: List Books API
// Run from Backend/: npm run express:problem:57
const express = require('express');
const app = express();
const books = [{ id: 1, title: 'Node Basics' }, { id: 2, title: 'Express Basics' }];
app.get('/api/books', (_req, res) => res.json(books));
if (require.main === module) app.listen(Number(process.env.PORT) || 4557);
module.exports = app;
