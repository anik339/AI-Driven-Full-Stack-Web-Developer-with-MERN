// Lesson 03: Introduction to Postman
// Run: npm run express:lesson:03
// বাংলা: Postman-এ method, URL, Params, Headers ও JSON Body সেট করা।
const express = require('express');
const app = express();
app.use(express.json()); // Postman Body > raw > JSON parse করার middleware
app.get('/test', (req, res) => res.json({ method: req.method, query: req.query }));
app.post('/test', (req, res) => res.status(201).json({ received: req.body }));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4303;
  app.listen(port, () => console.log('Lesson 03: http://localhost:' + port));
}
module.exports = app;
