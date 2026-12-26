// Problem 06: Name Query
// Goal: GET /greet?name=Anik
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/greet", (req, res) => res.json({ hello: String(req.query.name || "Guest") }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4506;
  app.listen(port, () => console.log('Practice 06 -> http://localhost:' + port));
}
module.exports = app;
