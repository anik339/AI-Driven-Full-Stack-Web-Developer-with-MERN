// Lesson 02: Installing Express.js and Basic Server
// Run: npm run express:lesson:02
// বাংলা: npm install express, app.listen, process.env.PORT, server URL।
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('My first Express server'));
app.get('/health', (req, res) => res.json({ status: 'ok' })); // API health check

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4302;
  app.listen(port, () => console.log('Lesson 02: http://localhost:' + port));
}
module.exports = app;
