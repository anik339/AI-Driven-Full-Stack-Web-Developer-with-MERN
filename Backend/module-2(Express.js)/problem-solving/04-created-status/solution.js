// Problem 04: Created Status
// Goal: POST /api/new
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/api/new", (req, res) => res.status(201).json({ id: 10, created: true }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4504;
  app.listen(port, () => console.log('Practice 04 -> http://localhost:' + port));
}
module.exports = app;
