// Problem 12: Square Parameter
// Goal: GET /square/6
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/square/:n", (req, res) => {
  const n = Number(req.params.n);
  if (!Number.isFinite(n)) return res.status(400).json({error: "Invalid number"});
  res.json({result: n * n});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4512;
  app.listen(port, () => console.log('Practice 12 -> http://localhost:' + port));
}
module.exports = app;
