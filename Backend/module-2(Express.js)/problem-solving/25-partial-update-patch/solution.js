// Problem 25: Partial Update PATCH
// Goal: PATCH /tasks/2
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.patch("/tasks/:id", (req, res) => res.json({ id: Number(req.params.id), status: req.body.status }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4525;
  app.listen(port, () => console.log('Practice 25 -> http://localhost:' + port));
}
module.exports = app;
