// Problem 15: No Content Response
// Goal: DELETE /cache
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.delete("/cache", (req, res) => res.status(204).end());

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4515;
  app.listen(port, () => console.log('Practice 15 -> http://localhost:' + port));
}
module.exports = app;
