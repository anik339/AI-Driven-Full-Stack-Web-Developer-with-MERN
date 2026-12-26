// Problem 33: Response Time Concept
// Goal: GET /ping
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.use((req, res, next) => {
  res.set("X-Timing-Demo", "yes");
  next();
});
app.get("/ping", (req, res) => res.json({pong: true}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4533;
  app.listen(port, () => console.log('Practice 33 -> http://localhost:' + port));
}
module.exports = app;
