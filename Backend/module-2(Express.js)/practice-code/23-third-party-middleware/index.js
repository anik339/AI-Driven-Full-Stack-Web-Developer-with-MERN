// Lesson 23: Third-party middleware functions in Express.js
// Run from Backend/: npm run express:lesson:23
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const allowedOrigin = 'http://127.0.0.1:5500';

// Each package provides middleware for a different responsibility.
app.use(helmet()); // Adds a set of security-related HTTP response headers.
app.use(morgan('dev')); // Logs method, URL, status and response time in the terminal.
app.use(cors({ origin: allowedOrigin })); // Allows browser requests from one known origin.
app.use(express.json()); // Built-in Express middleware: parses JSON request bodies.

app.get('/api/status', (_req, res) => {
  res.json({ message: 'Third-party middleware is running.', allowedOrigin });
});
app.post('/api/echo', (req, res) => {
  res.status(201).json({ received: req.body });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4323;
  app.listen(port, () => console.log(`Third-party middleware lesson: http://localhost:${port}`));
}
module.exports = app;
