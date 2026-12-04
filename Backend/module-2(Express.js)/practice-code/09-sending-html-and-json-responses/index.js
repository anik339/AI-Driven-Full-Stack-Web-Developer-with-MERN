// Lesson 09: Sending HTML and JSON Responses
// Run: npm run express:lesson:09
// বাংলা: res.send, res.json, res.type এবং HTML escape বিষয়।
const express = require('express');
const app = express();
app.get('/', (req, res) => res.type('html').send('<h1>Hello Express</h1><p>HTML response</p>'));
app.get('/api', (req, res) => res.json({ message: 'JSON response', data: [1, 2, 3] }));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4309;
  app.listen(port, () => console.log('Lesson 09: http://localhost:' + port));
}
module.exports = app;
