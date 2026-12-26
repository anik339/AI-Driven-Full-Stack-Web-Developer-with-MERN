// Problem 13: Bad Request Status
// Goal: GET /invalid
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/invalid", (req, res) => res.status(400).json({ error: "Invalid input" }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4513;
  app.listen(port, () => console.log('Practice 13 -> http://localhost:' + port));
}
module.exports = app;
