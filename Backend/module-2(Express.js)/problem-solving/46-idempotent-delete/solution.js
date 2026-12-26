// Problem 46: Idempotent Delete
// Goal: DELETE /records/7
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
const ids = new Set([7]);
app.delete("/records/:id", (req, res) => {
  ids.delete(Number(req.params.id));
  res.status(204).end();
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4546;
  app.listen(port, () => console.log('Practice 46 -> http://localhost:' + port));
}
module.exports = app;
