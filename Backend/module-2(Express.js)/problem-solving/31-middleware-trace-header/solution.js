// Problem 31: Middleware Trace Header
// Goal: GET /data
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.use((req, res, next) => {
  res.set("X-Trace", "practice");
  next();
});
app.get("/data", (req, res) => res.json({ok: true}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4531;
  app.listen(port, () => console.log('Practice 31 -> http://localhost:' + port));
}
module.exports = app;
