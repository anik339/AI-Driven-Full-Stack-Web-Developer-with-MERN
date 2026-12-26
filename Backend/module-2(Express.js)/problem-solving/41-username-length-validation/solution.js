// Problem 41: Username Length Validation
// Goal: POST /register
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/register", (req, res) => {
  const n = req.body?.username;
  if (typeof n !== "string" || n.length < 3) return res.status(400).json({error: "Username too short"});
  res.status(201).json({username: n});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4541;
  app.listen(port, () => console.log('Practice 41 -> http://localhost:' + port));
}
module.exports = app;
