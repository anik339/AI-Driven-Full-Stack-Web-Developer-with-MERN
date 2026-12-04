// Lesson 16: Request Body Validation
// Run: npm run express:lesson:16
// বাংলা: Validate types and length, return 400, never trust client values।
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' }));
app.post('/register', (req, res) => {
  const username = req.body?.username;
  if (typeof username !== 'string' || !/^[a-zA-Z0-9_]{3,20}$/.test(username)) return res.status(400).json({ error: 'username must be 3–20 letters/numbers/_' });
  res.status(201).json({ username, created: true });
});
app.get('/', (req, res) => res.send('POST /register with JSON username'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4316;
  app.listen(port, () => console.log('Lesson 16: http://localhost:' + port));
}
module.exports = app;
