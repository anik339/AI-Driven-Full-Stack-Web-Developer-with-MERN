// Problem 51: Global Middleware Header
// Run from Backend/: npm run express:problem:51
const express = require('express');
const app = express();
app.use((req, res, next) => {
  res.set('X-Practice-Middleware', 'active');
  next();
});
app.get('/middleware', (_req, res) => res.json({ middleware: 'active' }));
if (require.main === module) app.listen(Number(process.env.PORT) || 4551);
module.exports = app;
