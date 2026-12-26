// Problem 42: Slug Validation
// Goal: GET /articles/hello-world
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/articles/:slug", (req, res) => {
  if (!/^[a-z0-9-]+$/.test(req.params.slug)) return res.status(400).json({error: "Invalid slug"});
  res.json({slug: req.params.slug});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4542;
  app.listen(port, () => console.log('Practice 42 -> http://localhost:' + port));
}
module.exports = app;
