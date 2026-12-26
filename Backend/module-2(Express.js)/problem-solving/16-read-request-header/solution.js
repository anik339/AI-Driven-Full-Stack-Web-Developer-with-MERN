// Problem 16: Read Request Header
// Goal: GET /agent
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/agent", (req, res) => res.json({ platform: req.get("x-platform") || "unknown" }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4516;
  app.listen(port, () => console.log('Practice 16 -> http://localhost:' + port));
}
module.exports = app;
