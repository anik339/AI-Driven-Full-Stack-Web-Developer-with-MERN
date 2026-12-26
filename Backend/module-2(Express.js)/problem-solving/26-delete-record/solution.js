// Problem 26: Delete Record
// Goal: DELETE /comments/5
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.delete("/comments/:id", (req, res) => res.json({ deleted: Number(req.params.id) }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4526;
  app.listen(port, () => console.log('Practice 26 -> http://localhost:' + port));
}
module.exports = app;
