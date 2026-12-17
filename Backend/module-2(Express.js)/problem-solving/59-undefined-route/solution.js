// Problem 59: Undefined Route
// Run from Backend/: npm run express:problem:59
const express = require('express');
const app = express();
app.get('/known', (_req, res) => res.json({ route: 'known' }));
app.use((req, res) => res.status(404).json({ error: 'Not Found', path: req.originalUrl }));
if (require.main === module) app.listen(Number(process.env.PORT) || 4559);
module.exports = app;
