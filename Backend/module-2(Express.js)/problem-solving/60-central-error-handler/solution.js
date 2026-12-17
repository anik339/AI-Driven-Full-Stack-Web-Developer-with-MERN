// Problem 60: Central Error Handler
// Run from Backend/: npm run express:problem:60
const express = require('express');
const app = express();
app.get('/fail', (_req, _res, next) => next(new Error('internal details must not be sent to clients')));
app.use((error, _req, res, _next) => {
  console.error(error.message);
  res.status(500).json({ error: 'Internal server error.' });
});
if (require.main === module) app.listen(Number(process.env.PORT) || 4560);
module.exports = app;
