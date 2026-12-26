// Problem 08: Nested Route Params
// Goal: GET /teams/3/members/9
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.get("/teams/:teamId/members/:memberId", (req, res) => res.json({ team: req.params.teamId, member: req.params.memberId }));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4508;
  app.listen(port, () => console.log('Practice 08 -> http://localhost:' + port));
}
module.exports = app;
