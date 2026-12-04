// Lesson 04: Express Routing
// Run: npm run express:lesson:04
// বাংলা: Static GET routes, endpoint, route ordering, 404।
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Home page'));
app.get('/about', (req, res) => res.send('About us'));
app.get('/api/products', (req, res) => res.json([{ id: 1, name: 'Keyboard' }]));
app.use((req, res) => res.status(404).json({ error: 'Route not found' })); // last route

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4304;
  app.listen(port, () => console.log('Lesson 04: http://localhost:' + port));
}
module.exports = app;
