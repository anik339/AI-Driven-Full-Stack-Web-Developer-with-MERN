// Problem 50: Security Response Headers
// Goal: GET /secure
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set("X-Content-Type-Options", "nosniff");
  next();
});
app.get("/secure", (req, res) => res.json({secureHeaders: true}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4550;
  app.listen(port, () => console.log('Practice 50 -> http://localhost:' + port));
}
module.exports = app;
