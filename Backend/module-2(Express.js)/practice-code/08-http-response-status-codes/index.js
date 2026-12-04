// Lesson 08: HTTP Response Status Codes
// Run: npm run express:lesson:08
// বাংলা: 200, 201, 204, 400, 404, 409, 500; status semantics।
const express = require('express');
const app = express();
app.get('/ok', (req, res) => res.status(200).json({ message: 'Success' }));
app.post('/created', (req, res) => res.status(201).json({ id: 101 }));
app.delete('/removed', (req, res) => res.status(204).end()); // 204 has NO response body
app.get('/missing', (req, res) => res.status(404).json({ error: 'Not found' }));
app.get('/', (req, res) => res.send('Try /ok, /missing'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4308;
  app.listen(port, () => console.log('Lesson 08: http://localhost:' + port));
}
module.exports = app;
