// Problem 05: HTML Response
// Goal: GET /welcome
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/welcome", (req, res) => res.type("html").send("<h1>Welcome</h1>"));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4505;
  app.listen(port, () => console.log('Practice 05 -> http://localhost:' + port));
}
module.exports = app;
