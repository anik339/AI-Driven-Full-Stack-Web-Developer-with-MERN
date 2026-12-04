const express = require('express');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { taskRoutes } = require('./routes/tasks');
const { notFound, errorHandler } = require('./middleware/error-handler');

// Separate app creation from listen() so tests can bind to a random free port.
function createApp(repository) {
  const app = express();
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    req.requestId = randomUUID();
    res.setHeader('X-Request-Id', req.requestId);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Frame-Options', 'DENY');
    // Dashboard is same-origin; JavaScript is hosted locally, not from a CDN.
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'");
    next();
  });
  app.use(express.json({ limit: '64kb', strict: true }));
  app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'TaskFlow API', timestamp: new Date().toISOString() }));
  app.use('/api/tasks', taskRoutes(repository));
  app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));
  app.use('/api', notFound);
  // Unknown pages return the homepage only for root, all other paths 404.
  app.use((req, res) => res.status(404).send('Page not found. Open / for the dashboard.'));
  app.use(errorHandler);
  return app;
}
module.exports = { createApp };
