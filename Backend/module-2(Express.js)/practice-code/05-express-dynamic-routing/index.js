// Lesson 05: Express Dynamic Routing
// Run: npm run express:lesson:05
// বাংলা: Route parameter req.params, :id, path variable validate।
const express = require('express');
const app = express();
app.get('/users/:id', (req, res) => { // :id is dynamic route parameter
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: 'Valid numeric user id required' });
  res.json({ userId: id });
});
app.get('/', (req, res) => res.send('Try /users/12'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4305;
  app.listen(port, () => console.log('Lesson 05: http://localhost:' + port));
}
module.exports = app;
