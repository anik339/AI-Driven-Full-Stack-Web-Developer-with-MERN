// Lesson 20: API Security and Testing
// Run: npm run express:lesson:20
// বাংলা: Helmet-style basic headers, validation, health checks, integration tests।
const express = require('express');
const app = express();
app.disable('x-powered-by'); // Do not advertise implementation by default.
app.use(express.json({ limit: '10kb' })); // Limit request payload size.
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.post('/api/echo', (req, res) => {
  if (typeof req.body?.message !== 'string' || req.body.message.length > 100) return res.status(400).json({ error: 'message must be short text' });
  res.status(201).json({ message: req.body.message });
});
app.get('/', (req, res) => res.send('Try /health'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4320;
  app.listen(port, () => console.log('Lesson 20: http://localhost:' + port));
}
module.exports = app;
