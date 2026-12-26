// Problem 37: Async Error Handler
// Goal: GET /async-fail
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/async-fail", async(req, res) => {
  throw new Error("Rejected")
});
app.use((err, req, res, next) => res.status(500).json({error: "Async failure"}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4537;
  app.listen(port, () => console.log('Practice 37 -> http://localhost:' + port));
}
module.exports = app;
