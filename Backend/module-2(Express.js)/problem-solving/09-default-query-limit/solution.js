// Problem 09: Default Query Limit
// Goal: GET /items
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/items", (req, res) => res.json({ limit: Number(req.query.limit || 10) }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4509;
  app.listen(port, () => console.log('Practice 09 -> http://localhost:' + port));
}
module.exports = app;
