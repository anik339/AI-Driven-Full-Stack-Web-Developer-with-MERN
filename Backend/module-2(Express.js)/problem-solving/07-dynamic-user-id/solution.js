// Problem 07: Dynamic User Id
// Goal: GET /users/7
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/users/:id", (req, res) => res.json({ userId: req.params.id }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4507;
  app.listen(port, () => console.log('Practice 07 -> http://localhost:' + port));
}
module.exports = app;
