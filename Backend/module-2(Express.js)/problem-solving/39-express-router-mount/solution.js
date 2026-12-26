// Problem 39: Express Router Mount
// Goal: GET /api/teams
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
const router = express.Router();
router.get("/", (req, res) => res.json([{id: 1, name: "Dev"}]));
app.use("/api/teams", router);

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4539;
  app.listen(port, () => console.log('Practice 39 -> http://localhost:' + port));
}
module.exports = app;
