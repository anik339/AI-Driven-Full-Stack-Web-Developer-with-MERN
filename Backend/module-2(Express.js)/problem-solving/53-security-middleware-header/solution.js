// Problem 53: Security Middleware Header
// Run from Backend/: npm run express:problem:53
const express = require('express');
const helmet = require('helmet');
const app = express();
app.use(helmet());
app.get('/secure', (_req, res) => res.json({ secure: true }));
if (require.main === module) app.listen(Number(process.env.PORT) || 4553);
module.exports = app;
