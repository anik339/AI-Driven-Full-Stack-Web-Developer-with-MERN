// Lesson 19: Static Files and CORS Basics
// Run: npm run express:lesson:19
// বাংলা: express.static; same-origin requests; CORS risk, explicit allow origin।
const express = require('express');
const path = require('node:path');
const app = express();
// Serve ONLY known public directory, not private config or source code.
app.use('/static', express.static(path.join(__dirname, 'public')));
app.get('/api/data', (req, res) => {
  res.set('Access-Control-Allow-Origin', 'http://localhost:5173'); // specific allowed dev frontend
  res.json({ message: 'Hello frontend' });
});
app.get('/', (req, res) => res.send('Try /static/index.html or /api/data'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4319;
  app.listen(port, () => console.log('Lesson 19: http://localhost:' + port));
}
module.exports = app;
