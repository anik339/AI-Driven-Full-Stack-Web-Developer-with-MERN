// Problem 28: Category Filtering
// Goal: GET /products?category=tech
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/products", (req, res) => {
  const items = [{name: "Mouse", category: "tech"}, {name: "Desk", category: "home"}];
  res.json(items.filter(p => p.category === req.query.category));
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4528;
  app.listen(port, () => console.log('Practice 28 -> http://localhost:' + port));
}
module.exports = app;
