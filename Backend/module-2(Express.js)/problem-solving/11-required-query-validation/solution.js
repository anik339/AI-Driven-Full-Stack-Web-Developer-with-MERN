// Problem 11: Required Query Validation
// Goal: GET /search
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/search", (req, res) => !req.query.q ? res.status(400).json({ error: "q required" }) : res.json({ q: req.query.q }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4511;
  app.listen(port, () => console.log('Practice 11 -> http://localhost:' + port));
}
module.exports = app;
