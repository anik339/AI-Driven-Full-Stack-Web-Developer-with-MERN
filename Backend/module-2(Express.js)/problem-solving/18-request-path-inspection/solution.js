// Problem 18: Request Path Inspection
// Goal: GET /path?a=2
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/path", (req, res) => res.json({ path: req.path, query: String(req.query.a) }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4518;
  app.listen(port, () => console.log('Practice 18 -> http://localhost:' + port));
}
module.exports = app;
