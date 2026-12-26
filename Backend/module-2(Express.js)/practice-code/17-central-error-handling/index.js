// Lesson 17: Central Error Handling
// Run: npm run express:lesson:17
// বাংলা: Express 5 async reject propagation, 404, error middleware চারটি argument।
const express = require('express');
const app = express();
app.get('/failure', async (req, res) => {
  throw new Error('Demo error');
}); // Express 5 catches rejected promises.
app.get('/', (req, res) => res.send('Try /failure'));
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => { // 4 args = ERROR middleware.
  console.error('Internal error:', err.message);
  res.status(500).json({ error: 'Internal server error' }); // No stack leaks.
});

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4317;
  app.listen(port, () => console.log('Lesson 17: http://localhost:' + port));
}
module.exports = app;
