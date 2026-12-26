// Problem 21: JSON Echo
// Goal: POST /echo
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/echo", (req, res) => res.json({ name: req.body.name }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4521;
  app.listen(port, () => console.log('Practice 21 -> http://localhost:' + port));
}
module.exports = app;
