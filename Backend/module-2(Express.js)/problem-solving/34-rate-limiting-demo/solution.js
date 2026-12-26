// Problem 34: Rate Limiting Demo
// Goal: GET /limited
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
let hits = 0;
app.use("/limited", (req, res, next) => {
  hits++;
  if (hits > 5) return res.status(429).json({error: "Too many requests"});
  next();
});
app.get("/limited", (req, res) => res.json({attempt: hits}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4534;
  app.listen(port, () => console.log('Practice 34 -> http://localhost:' + port));
}
module.exports = app;
