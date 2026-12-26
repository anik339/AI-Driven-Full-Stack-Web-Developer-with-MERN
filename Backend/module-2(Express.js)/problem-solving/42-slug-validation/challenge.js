// Problem 42: Slug Validation (STARTER – incomplete by design)
// TASK: GET /articles/hello-world
// Hint: Use the correct Express request/response APIs.
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' }));

// TODO: implement the route/middleware without looking at solution.js.
// This 501 response reminds you the challenge is not solved yet.
app.use((req, res) => res.status(501).json({error: 'TODO: implement your solution'}));
if (require.main === module) app.listen(Number(process.env.PORT) || 4542, () => console.log('Challenge server started'));
module.exports = app;
