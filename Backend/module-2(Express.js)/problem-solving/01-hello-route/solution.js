// Problem 01: Hello Route
// Goal: GET /
// HINT: app.get + res.json
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/", (req, res) => res.json({ message: "Hello Express" }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4501;
  app.listen(port, () => console.log('Practice 01 -> http://localhost:' + port));
}
module.exports = app;
