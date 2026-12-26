// Problem 30: Count Statistics
// Goal: GET /stats
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/stats", (req, res) => {
  const events = ["a", "b", "c"];
  res.json({total: events.length});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4530;
  app.listen(port, () => console.log('Practice 30 -> http://localhost:' + port));
}
module.exports = app;
