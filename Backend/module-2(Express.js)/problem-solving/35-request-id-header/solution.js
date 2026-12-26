// Problem 35: Request Id Header
// Goal: GET /request-id
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.use((req, res, next) => {
  req.requestId = "demo-123";
  next();
});
app.get("/request-id", (req, res) => res.json({requestId: req.requestId}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4535;
  app.listen(port, () => console.log('Practice 35 -> http://localhost:' + port));
}
module.exports = app;
