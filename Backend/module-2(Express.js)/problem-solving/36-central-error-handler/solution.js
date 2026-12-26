// Problem 36: Central Error Handler
// Goal: GET /fail
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/fail", (req, res, next) => next(new Error("Internal")));
app.use((err, req, res, next) => res.status(500).json({error: "Server error"}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4536;
  app.listen(port, () => console.log('Practice 36 -> http://localhost:' + port));
}
module.exports = app;
