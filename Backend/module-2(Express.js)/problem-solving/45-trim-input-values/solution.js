// Problem 45: Trim Input Values
// Goal: POST /tags
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
app.post("/tags", (req, res) => {
  const label = req.body?.label;
  if (typeof label !== "string") return res.status(400).json({error: "label required"});
  res.status(201).json({label: label.trim().toLowerCase()});
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4545;
  app.listen(port, () => console.log('Practice 45 -> http://localhost:' + port));
}
module.exports = app;
