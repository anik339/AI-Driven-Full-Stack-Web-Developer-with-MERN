// Problem 27: Pagination
// Goal: GET /books?page=2&limit=2
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/books", (req, res) => {
  const items = [1, 2, 3, 4, 5];
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.max(1, Number(req.query.limit) || 2);
  res.json({ page, items: items.slice((page - 1 )* limit, page * limit) });
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4527;
  app.listen(port, () => console.log('Practice 27 -> http://localhost:' + port));
}
module.exports = app;
