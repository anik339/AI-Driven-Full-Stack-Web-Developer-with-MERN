// Problem 32: API Key Middleware
// Goal: GET /private
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.use("/private", (req, res, next) => req.get("x-api-key") === "practice-key"?next(): res.status(401).json({error: "Unauthorized"}));
app.get("/private", (req, res) => res.json({allowed: true}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4532;
  app.listen(port, () => console.log('Practice 32 -> http://localhost:' + port));
}
module.exports = app;
