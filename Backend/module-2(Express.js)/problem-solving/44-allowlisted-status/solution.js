// Problem 44: Allowlisted Status
// Goal: PATCH /shipments/3
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.patch("/shipments/:id", (req, res) => {
  const s = req.body?.status;
  if (!["packed", "shipped", "delivered"].includes(s)) return res.status(400).json({error: "Invalid status"});
  res.json({status: s});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4544;
  app.listen(port, () => console.log('Practice 44 -> http://localhost:' + port));
}
module.exports = app;
