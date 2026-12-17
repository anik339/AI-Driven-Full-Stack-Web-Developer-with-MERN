// Lesson 24: Setting and Reading Cookies in Express.js
// Run from Backend/: npm run express:lesson:24
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

// A real application should read this secret from an environment variable.
// This hard-coded value is only for the isolated lesson demonstration.
app.use(cookieParser('lesson-only-secret-change-this'));

const cookieOptions = {
  httpOnly: true, // Browser JavaScript cannot read this cookie through document.cookie.
  sameSite: 'lax', // Basic cross-site request protection for this demo.
  secure: process.env.NODE_ENV === 'production', // HTTPS only in production.
  maxAge: 15 * 60 * 1000, // 15 minutes, in milliseconds.
  path: '/'
};

app.post('/cookies/set', (_req, res) => {
  res.cookie('learningPreference', 'dark', { ...cookieOptions, signed: true });
  res.json({ message: 'A signed learningPreference cookie was set.' });
});

app.get('/cookies/read', (req, res) => {
  // Signed cookies are exposed through req.signedCookies, not req.cookies.
  const preference = req.signedCookies.learningPreference || null;
  res.json({ preference, cookieValid: preference !== false });
});

app.post('/cookies/clear', (_req, res) => {
  // Use the same path/domain/security identity when clearing a cookie.
  res.clearCookie('learningPreference', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/'
  });
  res.json({ message: 'Cookie cleared.' });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4324;
  app.listen(port, () => console.log(`Cookie lesson: http://localhost:${port}`));
}
module.exports = app;
