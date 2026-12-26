// Problem 43: Numeric Id Validation
// Goal: GET /orders/abc
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/orders/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({error: "Positive integer id required"});
  res.json({id});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4543;
  app.listen(port, () => console.log('Practice 43 -> http://localhost:' + port));
}
module.exports = app;
