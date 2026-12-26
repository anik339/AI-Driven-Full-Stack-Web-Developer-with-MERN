// Problem 29: Descending Sort
// Goal: GET /scores?order=desc
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/scores", (req, res) => {
  const scores = [8, 3, 12];
  res.json(req.query.order === "desc"?scores.sort((a, b) => b - a): scores.sort((a, b) => a - b));
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4529;
  app.listen(port, () => console.log('Practice 29 -> http://localhost:' + port));
}
module.exports = app;
