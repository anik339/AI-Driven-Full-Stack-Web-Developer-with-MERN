// Problem 54: Set Signed Cookie
// Run from Backend/: npm run express:problem:54
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser('practice-secret'));
app.post('/cookie', (_req, res) => {
  res.cookie('theme', 'dark', { signed: true, httpOnly: true, sameSite: 'lax' });
  res.json({ cookieSet: true });
});
if (require.main === module) app.listen(Number(process.env.PORT) || 4554);
module.exports = app;
