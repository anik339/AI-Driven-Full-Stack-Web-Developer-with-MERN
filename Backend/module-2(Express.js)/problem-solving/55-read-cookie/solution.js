// Problem 55: Read Cookie
// Run from Backend/: npm run express:problem:55
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser());
app.get('/cookie', (req, res) => res.json({ theme: req.cookies.theme || null }));
if (require.main === module) app.listen(Number(process.env.PORT) || 4555);
module.exports = app;
