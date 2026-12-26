// Problem 19: Redirect Response
// Goal: GET /old
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/old", (req, res) => res.status(302).location("/new").end()); // Redirect with Location header

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4519;
  app.listen(port, () => console.log('Practice 19 -> http://localhost:' + port));
}
module.exports = app;
