// Problem 23: Create To Do
// Goal: POST /todos
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/todos", (req, res) => res.status(201).json({ id: 1, title: req.body.title, done: false }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4523;
  app.listen(port, () => console.log('Practice 23 -> http://localhost:' + port));
}
module.exports = app;
