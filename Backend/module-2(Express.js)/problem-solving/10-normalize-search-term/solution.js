// Problem 10: Normalize Search Term
// Goal: GET /search?q=%20NODE%20
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/search", (req, res) => res.json({ q: String(req.query.q || "").trim().toLowerCase() }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4510;
  app.listen(port, () => console.log('Practice 10 -> http://localhost:' + port));
}
module.exports = app;
