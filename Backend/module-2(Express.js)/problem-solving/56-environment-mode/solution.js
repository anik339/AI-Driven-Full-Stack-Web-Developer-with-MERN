// Problem 56: Environment Mode
// Run from Backend/: npm run express:problem:56
const express = require('express');
const app = express();
app.get('/mode', (_req, res) => res.json({ mode: process.env.APP_MODE || 'practice' }));
if (require.main === module) app.listen(Number(process.env.PORT) || 4556);
module.exports = app;
