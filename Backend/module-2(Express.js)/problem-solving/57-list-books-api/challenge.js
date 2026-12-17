// Problem 57: STARTER FILE
// Read README.md, then implement the required route/middleware here.
// Do not copy solution.js until you have made your own attempt.
const express = require('express');
const app = express();
app.use(express.json());

// TODO: Add the middleware or route described in README.md.
app.use((req, res) => res.status(501).json({ error: 'TODO: implement this challenge' }));

if (require.main === module) {
  app.listen(Number(process.env.PORT) || 4557, () => console.log('Challenge server started'));
}
module.exports = app;
