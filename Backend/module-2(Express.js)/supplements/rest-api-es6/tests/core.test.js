import test from 'node:test';
import assert from 'node:assert/strict';
import { createProductStore, validateProduct } from '../src/services/products.js';
import { createLimiter } from '../src/middleware/rate-limit.js';
import { generate, validateAI } from '../src/services/ai.js';

test('CRUD, store isolation and allowlisted fields', () => {
  const store = createProductStore();
  const data = validateProduct({ id: 'bad', name: ' Mouse ', price: 50, category: 'Tech' });
  const created = store.create(data);
  assert.notEqual(created.id, 'bad');
  assert.equal(created.name, 'Mouse');
  assert.equal(store.update(created.id, { price: 60 }).price, 60);
  assert.equal(store.remove(created.id), true);
  assert.equal(store.find(created.id), undefined);
  assert.equal(createProductStore().list().length, 1);
});
test('invalid input and empty patch are rejected', () => {
  assert.throws(() => validateProduct({ name: 'a', price: -1, category: 'b' }));
  assert.throws(() => validateProduct({ id: 'x' }, true));
});
test('rate limit rejects over quota and resets after time window', () => {
  let time = 0;
  const check = createLimiter({ limit: 2, windowMs: 1000, now: () => time });
  assert.equal(check('a').allowed, true);
  assert.equal(check('a').allowed, true);
  assert.equal(check('a').allowed, false);
  assert.equal(check('b').allowed, true);
  time = 1001;
  assert.equal(check('a').allowed, true);
});
test('offline AI never calls provider', async () => {
  const result = await generate({ task: 'classify', text: 'help please' }, {
    env: {}, fetcher: () => { throw Error('unexpected fetch'); }
  });
  assert.deepEqual(result, { mode: 'offline-demo', output: 'support' });
  assert.throws(() => validateAI({ task: 'unknown', text: 'hi' }));
});
test('live provider request uses fixed endpoint and extracts text (mocked)', async () => {
  const result = await generate({ task: 'summarize', text: 'Input text' }, {
    env: { AI_LIVE: 'true', OPENAI_API_KEY: 'mock-key', OPENAI_MODEL: 'mock-model' },
    fetcher: async (url, options) => {
      assert.equal(url, 'https://api.openai.com/v1/responses');
      assert.equal(options.headers.Authorization, 'Bearer mock-key');
      assert.equal(JSON.parse(options.body).input, 'Input text');
      return { ok: true, json: async () => ({ output: [{ type: 'message', content: [{ type: 'output_text', text: 'Summary' }] }] }) };
    }
  });
  assert.equal(result.output, 'Summary');
});
test('missing live configuration and upstream failure are rejected', async () => {
  await assert.rejects(generate({ task: 'describe', text: 'Item' }, { env: { AI_LIVE: 'true' } }), /configuration/);
  await assert.rejects(generate({ task: 'describe', text: 'Item' }, {
    env: { AI_LIVE: 'true', OPENAI_API_KEY: 'mock', OPENAI_MODEL: 'mock' },
    fetcher: async () => ({ ok: false })
  }), /unavailable/);
});
