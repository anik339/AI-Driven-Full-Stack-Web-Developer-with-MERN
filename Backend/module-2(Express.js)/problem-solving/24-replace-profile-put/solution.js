// Problem 24: Replace Profile PUT
// Goal: PUT /profiles/4
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.put("/profiles/:id", (req, res) => res.json({ id: Number(req.params.id), name: req.body.name }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4524;
  app.listen(port, () => console.log('Practice 24 -> http://localhost:' + port));
}
module.exports = app;
