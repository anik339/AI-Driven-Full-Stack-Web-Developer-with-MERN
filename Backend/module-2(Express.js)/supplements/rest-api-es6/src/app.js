import express from 'express';
import helmet from 'helmet';
import { fileURLToPath } from 'node:url';
import { createProductStore } from './services/products.js';
import { productRoutes } from './routes/products.js';
import { rateLimit } from './middleware/rate-limit.js';
import { generate } from './services/ai.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

export function createApp({ store = createProductStore(), ai = generate, aiLimit = 5 } = {}) {
  const app = express();
  // Keep middleware before routes; errors after routes.
  app.use(helmet());
  app.use(express.json({ limit: '16kb' }));
  app.use('/api', rateLimit({ limit: 60 }));
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/products', productRoutes(store));

  // Cookie demonstration only: not an authenticated session.
  app.post('/demo/cookie', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.cookie('study_demo', 'reading', { httpOnly: true, sameSite: 'strict', secure: req.secure, maxAge: 300_000 });
    res.json({ message: 'Demo cookie set; not a login token' });
  });
  app.get('/demo/ssr', (req, res) => {
    const items = store.list().map(p => '<li>' + escapeHtml(p.name) + '</li>').join('');
    res.type('html').send('<!doctype html><html lang="en"><title>SSR demo</title><h1>Server-rendered products</h1><ul>' + items + '</ul><a href="/demo/csr">Compare CSR</a></html>');
  });
  app.get('/demo/csr', (req, res) => {
    res.type('html').send('<!doctype html><html lang="en"><title>CSR demo</title><h1>Client-rendered products</h1><ul id="products"></ul><p id="status"></p><script src="/demo/csr.js" type="module"></script><a href="/demo/ssr">Compare SSR</a></html>');
  });
  app.get('/demo/csr.js', (req, res) => {
    res.sendFile(fileURLToPath(new URL('../public/csr.js', import.meta.url)));
  });

  // Stricter limiter on potentially billable AI calls; no anonymous public deployment.
  app.post('/api/ai', rateLimit({ limit: aiLimit }), async (req, res, next) => {
    try { res.json({ data: await ai(req.body) }); } catch (error) { next(error); }
  });
  app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
  app.use((error, req, res, next) => {
    const status = [400, 413, 502, 503].includes(error.status) ? error.status : 500;
    // Internal details stay server-side; don't echo user input or provider messages.
    const message = status === 500 ? 'Internal server error' :
      error.type === 'entity.parse.failed' ? 'Invalid JSON' :
      error.type === 'entity.too.large' ? 'Request body too large' : error.message;
    res.status(status).json({ error: message });
  });
  return app;
}
