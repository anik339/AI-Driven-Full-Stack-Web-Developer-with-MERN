// Problem 17: Read HTTP Method
// Goal: POST /method
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/method", (req, res) => res.json({ method: req.method }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4517;
  app.listen(port, () => console.log('Practice 17 -> http://localhost:' + port));
}
module.exports = app;
