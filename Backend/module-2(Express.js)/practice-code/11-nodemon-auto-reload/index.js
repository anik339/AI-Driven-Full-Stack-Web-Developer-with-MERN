// Lesson 11: Nodemon Auto Reload
// Run: npm run express:lesson:11
// বাংলা: npx nodemon, npm run dev, dev-only auto-restart।
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Change this text and save: nodemon restarts server!'));
app.get('/status', (req, res) => res.json({ uptimeSeconds: Math.round(process.uptime()) }));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4311;
  app.listen(port, () => console.log('Lesson 11: http://localhost:' + port));
}
module.exports = app;
