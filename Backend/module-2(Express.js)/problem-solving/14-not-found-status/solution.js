// Problem 14: Not Found Status
// Goal: GET /missing
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/missing", (req, res) => res.status(404).json({ error: "Missing record" }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4514;
  app.listen(port, () => console.log('Practice 14 -> http://localhost:' + port));
}
module.exports = app;
