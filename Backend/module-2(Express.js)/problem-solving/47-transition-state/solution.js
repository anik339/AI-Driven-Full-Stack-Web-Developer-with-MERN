// Problem 47: Transition State
// Goal: PATCH /tickets/1
// HINT: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
let ticket = {id: 1, status: "open"};
app.patch("/tickets/:id", (req, res) => {
  if (ticket.status !== "open" || req.body?.status !== "in-progress") return res.status(409).json({error: "Transition invalid"});
  ticket = {...ticket, status: "in-progress"};
  res.json(ticket);
});

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4547;
  app.listen(port, () => console.log('Practice 47 -> http://localhost:' + port));
}
module.exports = app;
