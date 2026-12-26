// Express application — request থেকে validation, store update ও response পর্যন্ত এই file-এ দেখুন।
const express = require('express');
const path = require('node:path');
const {ApiError, storeFor, setup, str, integer, idFor, pagination, finish} = require('../../_shared/core');
const SEED = {articles: [{
      id: 1,
      title: 'What is Express?',
      body: 'Express is a small web application framework for Node.js.',
      tags: ['express', 'node']
    }, {
      id: 2,
      title: 'What is middleware?',
      body: 'Middleware runs during the request response cycle and can call next().',
      tags: ['express', 'middleware']
    }]};
// Construct the app separately from server startup so tests can create an isolated instance.
function createApp(opts = {}) {
  const app = express();
  setup(app);
  const store = storeFor(path.join(__dirname, '../data/db.json'), SEED, opts);
  // Health route checks whether the HTTP application responds.
  app.get('/api/health', (req, res) => res.json({
    status: 'ok',
    service: 'knowledge',
    aiMode: process.env.AI_PROVIDER_URL?'remote-provider-configured': 'local-search-demo'
  }));
  app.get('/api/articles', (req, res) => {
    const q = String(req.query.q || '').toLowerCase();
    const items = store.read().articles.filter(a => !q ||`${a.title} ${a.body} ${a.tags.join(' ')}`.toLowerCase().includes(q));
    res.json(pagination(items, req.query));
  });
  // Write endpoint: validate the request before persisting changes.
  app.post('/api/articles', (req, res) => {
    const title = str(req.body?.title, 'title', 3, 120), body = str(req.body?.body, 'body', 10, 2000);
    const tags = Array.isArray(req.body?.tags) ? req.body.tags.slice(0, 10).map(t => str(t, 'tag', 1, 30)) : [];
    const article = store.update(data => {
      const a = {id: idFor(data.articles), title, body, tags};
      data.articles.push(a);
      return a;
    });
    res.status(201).json(article);
  });
  app.get('/api/articles/:id', (req, res) => {
    const a = store.read().articles.find(x => x.id === integer(req.params.id, 'id'));
    if (!a) throw new ApiError(404, 'Article not found');
    res.json(a);
  });
  app.post('/api/assistant/ask', async(req, res) => {
    const question = str(req.body?.question, 'question', 3, 500);
    const articles = store.read().articles;
    // Offline deterministic retrieval by keyword overlap. NOT a generative AI model.
    const words = question.toLowerCase().match(/[a-z0-9]+/g) || [];
    const candidates = articles.map(a => ( {article: a, score: words.filter(w => w.length > 2 &&`${a.title} ${a.body} ${a.tags.join(' ')}`.toLowerCase().includes(w)).length})).sort((a, b) => b.score - a.score);
    const top = candidates.filter(c => c.score > 0).slice(0, 3).map(c => ( {id: c.article.id, title: c.article.title, snippet: c.article.body.slice(0, 150)}));
    // Real provider integration is OPTIONAL, server-side only, and never sends browser a secret.
    if (process.env.AI_PROVIDER_URL && process.env.AI_PROVIDER_KEY) {
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 5000);
      try {
        const url = new URL(process.env.AI_PROVIDER_URL);
        if (url.protocol !== 'https:') throw new ApiError(500, 'AI upstream URL must use HTTPS');
        const remote = await fetch(url, {
          method: 'POST',
          signal: controller.signal,
          headers: {'content-type': 'application/json', 'authorization':`Bearer ${process.env.AI_PROVIDER_KEY}`},
          body: JSON.stringify({question, context: top})
        });
        if (!remote.ok) throw new ApiError(502, 'AI provider returned an error');
        const result = await remote.json();
        return res.json({mode: 'configured-external-ai-provider', response: result, relatedArticles: top});
      } catch (e) {
        if (e.status) throw e;
        throw new ApiError(502, 'AI upstream unavailable');
      } finally {
        clearTimeout(timer);
      }
    }
    res.json({
      mode: 'offline-keyword-search-not-generative-ai',
      answer: top.length?'Relevant reading suggestions found': 'No matching articles found',
      relatedArticles: top
    });
  });
  // Derive report values from stored records rather than manually maintained counters.
  app.get('/api/analytics', (req, res) => {
    const d = store.read();
    res.json({
      articles: d.articles.length,
      tags: [...new Set(d.articles.flatMap(a => a.tags))].length,
      aiMode: process.env.AI_PROVIDER_URL?'configured': 'offline-demo'
    });
  });
  finish(app, path.join(__dirname, '../public'));
  return app;
}
module.exports = {createApp};
