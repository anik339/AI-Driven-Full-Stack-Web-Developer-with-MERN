// Problem 38: Fallback 404 Middleware
// Goal: GET /not-a-route
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/exists", (req, res) => res.send("ok"));
app.use((req, res) => res.status(404).json({error: "Unknown endpoint"}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4538;
  app.listen(port, () => console.log('Practice 38 -> http://localhost:' + port));
}
module.exports = app;
