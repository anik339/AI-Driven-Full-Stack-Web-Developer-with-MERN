// Lesson 07: Request and Response Objects
// Run: npm run express:lesson:07
// বাংলা: req.method, req.headers, req.ip, res.set, res.status, res.json।
const express = require('express');
const app = express();
app.get('/inspect', (req, res) => {
  res.set('X-Lesson', 'request-response'); // response header
  res.status(200).json({ method: req.method, path: req.path, userAgent: req.get('user-agent') || 'unknown' });
});
app.get('/', (req, res) => res.send('Try /inspect'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4307;
  app.listen(port, () => console.log('Lesson 07: http://localhost:' + port));
}
module.exports = app;
