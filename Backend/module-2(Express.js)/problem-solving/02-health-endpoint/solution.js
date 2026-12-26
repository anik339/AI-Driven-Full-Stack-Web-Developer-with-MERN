// Problem 02: Health Endpoint
// Goal: GET /health
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/health", (req, res) => res.json({ status: "healthy" }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4502;
  app.listen(port, () => console.log('Practice 02 -> http://localhost:' + port));
}
module.exports = app;
