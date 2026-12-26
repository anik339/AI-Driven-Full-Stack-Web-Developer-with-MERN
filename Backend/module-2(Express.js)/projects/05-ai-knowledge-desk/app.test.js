const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createApp} = require('./src/app');
const {withServer} = require('../_shared/test-helper');
test('knowledge: offline article retrieval is not falsely called AI', () => withServer(createApp, async api => {
  const answer = await api('POST', '/api/assistant/ask', {question: 'What is middleware?'});
  assert.equal(answer.status, 200);
  assert.equal(answer.body.mode, 'offline-keyword-search-not-generative-ai');
  assert.ok(answer.body.relatedArticles.length > 0);
}));
test('knowledge: create article, search, reject invalid', () => withServer(createApp, async api => {
  const newArticle = await api('POST', '/api/articles', {title: 'REST Basics', body: 'REST API uses HTTP verbs for resources.', tags: ['api']});
  assert.equal(newArticle.status, 201);
  const found = await api('GET', '/api/articles?q=REST');
  assert.equal(found.body.total, 1);
  assert.equal((await api('POST', '/api/assistant/ask', {question: 'x'})).status, 400);
}));
