// Problem 52: Route Middleware Access
// Run from Backend/: npm run express:problem:52
const express = require('express');
const app = express();
function requireLearner(req, res, next) {
  if (req.get('x-role') !== 'learner') return res.status(403).json({ error: 'Forbidden' });
  next();
}
app.get('/library', requireLearner, (_req, res) => res.json({ access: 'granted' }));
if (require.main === module) app.listen(Number(process.env.PORT) || 4552);
module.exports = app;
