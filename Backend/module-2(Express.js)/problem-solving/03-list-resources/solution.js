// Problem 03: List Resources
// Goal: GET /api/books
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/api/books", (req, res) => res.json([{id: 1, title: "Clean Code"}, {id: 2, title: "Node Basics"}]));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4503;
  app.listen(port, () => console.log('Practice 03 -> http://localhost:' + port));
}
module.exports = app;
