// Problem 48: Nested Comments
// Goal: POST /posts/3/comments
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/posts/:id/comments", (req, res) => res.status(201).json({postId: Number(req.params.id), comment: req.body.comment}));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4548;
  app.listen(port, () => console.log('Practice 48 -> http://localhost:' + port));
}
module.exports = app;
