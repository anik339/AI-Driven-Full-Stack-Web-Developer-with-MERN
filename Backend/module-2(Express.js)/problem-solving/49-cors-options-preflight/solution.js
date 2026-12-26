// Problem 49: CORS OPTIONS Preflight
// Goal: OPTIONS /api/data
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.options("/api/data", (req, res) => res.set({"Access-Control-Allow-Origin": "http://localhost:5173", "Access-Control-Allow-Methods": "GET,POST,OPTIONS"}).status(204).end());

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4549;
  app.listen(port, () => console.log('Practice 49 -> http://localhost:' + port));
}
module.exports = app;
