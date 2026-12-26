// Problem 20: Response Header
// Goal: GET /download
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/download", (req, res) => res.set("X-Download", "ready").json({ ok: true }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4520;
  app.listen(port, () => console.log('Practice 20 -> http://localhost:' + port));
}
module.exports = app;
