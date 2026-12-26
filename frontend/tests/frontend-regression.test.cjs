// Browser-like DOM regression tests; no live network or backend database.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, VirtualConsole } = require('jsdom');
const storage = require('../shared/storage.js');
const root = path.resolve(__dirname, '..', 'projects');
const names = fs.readdirSync(root).filter(name => /^\d\d-/.test(name)).sort();
const tick = () => new Promise(resolve => setTimeout(resolve, 15));
const course = title => ( { id: '1', title, instructor: 'Demo', level: 'Beginner', description: 'Test' });
const jsonResponse = body => ( { ok: true, status: 200, json: async () => body });

function loadApp(index, options = {}) {
  const folder = path.join(root, names[index - 1]);
  const errors = [];
  const console = new VirtualConsole();
  console.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(fs.readFileSync(path.join(folder, 'index.html'), 'utf8'), {
    url: 'http://localhost:5500/frontend/projects/' + names[index - 1] + '/',
    runScripts: 'outside-only',
    virtualConsole: console
  });
  const { window } = dom, doc = window.document;
  // jsdom does not implement layout-dependent scrolling; actual visuals are tested separately.
  window.HTMLElement.prototype.scrollIntoView = () => {};
  window.matchMedia = () => ( { matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
  for (const [key, value] of Object.entries(options.storage || {})) window.localStorage.setItem(key, JSON.stringify(value));
  if (options.blockStorage) Object.defineProperty(window, 'localStorage', { get() {
      throw new Error('Blocked');
    }, configurable: true });
  window.fetch = options.fetch || ( async url => jsonResponse(url.endsWith('/health') ? { ok: true } : { data: [course('Demo course')] }));
  try {
    for (const script of doc.querySelectorAll('script[src]')) {
      const file = path.resolve(folder, script.getAttribute('src'));
      if (fs.existsSync(file)) window.eval(fs.readFileSync(file, 'utf8'));
    }
  } catch (error) {
    window.close();
    throw error;
  }
  return { dom, window, doc, errors, close: () => window.close() };
}
test('Shared storage rejects malformed types and blocked storage safely', () => {
  const get = () => ( {getItem: () => '{"wrong":true}'});
  assert.deepEqual(storage.readJSON(get, 'cart', []), []);
  assert.deepEqual(storage.readJSON(() => {
    throw Error('blocked');
  }, 'rows', [1]), [1]);
  assert.equal(storage.writeJSON(() => {
    throw Error('blocked');
  }, 'rows', []), false);
});
test('Cart sanitizes invalid quantities, missing IDs and duplicates', () => {
  assert.deepEqual(storage.normalizeCart([null, {id: 1, quantity: 2}, {id: 1, quantity: 99}, {id: 2, quantity: '<img>'}, {id: 4, quantity: 3}], [{id: 1}, {id: 2}]), [{id: 1, quantity: 99}]);
  assert.deepEqual(storage.normalizeWishlist([1, 1, 4, null], [{id: 1}]), [1]);
});
for (let i = 1; i <= 6; i++) {
  test(names[i - 1] + ' initializes without runtime errors', async () => {
    const app = loadApp(i);
    try {
      await tick();
      assert.equal(app.errors.length, 0, app.errors.map(String).join('\n'));
    }
    finally {
      app.close();
    }
  });
}
test('Portfolio theme remains usable when browser storage is blocked', () => {
  const a = loadApp(1, {blockStorage: true});
  try {
    a.doc.querySelector('#theme-toggle').click();
    assert.ok(a.doc.body.classList.contains('dark-theme'));
    assert.equal(a.errors.length, 0);
  }
  finally {
    a.close();
  }
});
test('Storefront recovers a malformed cart, then adds and persists a product', () => {
  const a = loadApp(2, {storage: {'nova-market-cart-v1': {}, 'nova-market-wishlist-v1': [999]}});
  try {
    assert.equal(a.doc.querySelector('#cart-count').textContent, '0');
    a.doc.querySelector('[data-action="add"]').click();
    assert.equal(a.doc.querySelector('#cart-count').textContent, '1');
    assert.equal(JSON.parse(a.window.localStorage.getItem('nova-market-cart-v1'))[0].quantity, 1);
    assert.equal(a.errors.length, 0);
  }
  finally {
    a.close();
  }
});
test('Dashboard ignores malformed customer records and still renders', () => {
  const a = loadApp(3, {storage: {'northstar-customers-v2': [null, {id: 1, name: 'Valid', email: 'v@example.test', location: 'Demo', orders: 0, spent: 0}], 'northstar-products-v2': {}}});
  try {
    a.doc.querySelector('[data-page="Customers"]').click();
    assert.match(a.doc.body.textContent, /Valid/);
    assert.equal(a.errors.length, 0, a.errors.map(String).join("\n"));
  }
  finally {
    a.close();
  }
});
test('Kanban skips invalid records and can still create a task', () => {
  const a = loadApp(4, {storage: {'taskflow-project-tasks-v2-website': [null]}});
  try {
    a.doc.querySelector('#open-add-task').click();
    a.doc.querySelector('#task-title').value = 'Regression task';
    a.doc.querySelector('#task-form').dispatchEvent(new a.window.Event('submit', {bubbles: true, cancelable: true}));
    assert.match(a.doc.body.textContent, /Regression task/);
    assert.equal(a.errors.length, 0);
  }
  finally {
    a.close();
  }
});
test('Job portal recovers malformed listings and saves only demo metadata', () => {
  const a = loadApp(5, {storage: {'launchpad-employer-jobs-v1': [null, {}]}});
  try {
    a.doc.querySelector('[data-view]').click();
    a.doc.querySelector('#detail-apply').click();
    a.doc.querySelector('#applicant-name').value = 'Demo Applicant';
    a.doc.querySelector('#applicant-email').value = 'demo@example.test';
    a.doc.querySelector('#apply-form').dispatchEvent(new a.window.Event('submit', {bubbles: true, cancelable: true}));
    const value = a.window.localStorage.getItem('launchpad-applications-v1');
    assert.equal(JSON.parse(value).length, 1);
    assert.ok(!value.includes('demo@example.test') && !value.includes('Demo Applicant'));
    assert.equal(a.errors.length, 0);
  } finally {
    a.close();
  }
});
test('Course Library ignores an older response when a newer search finishes', async () => {
  let finishOld;
  const a = loadApp(6, {fetch: async url => {
      if (url.includes('search=old')) return new Promise(resolve => {
        finishOld = () => resolve(jsonResponse({data: [course('Old result')]}));
      });
      if (url.includes('search=new')) return jsonResponse({data: [course('New result')]});
      return jsonResponse(url.endsWith('/health')?{ok: true}: {data: [course('Initial')]});
    }});
  try {
    await tick();
    const search = a.doc.querySelector('#searchInput');
    const submit = () => a.doc.querySelector('#searchForm').dispatchEvent(new a.window.Event('submit', {bubbles: true, cancelable: true}));
    search.value = 'old';
    submit();
    await tick();
    assert.equal(typeof finishOld, 'function');
    search.value = 'new';
    submit();
    await tick();
    finishOld();
    await tick();
    assert.match(a.doc.querySelector('#courseGrid').textContent, /New result/);
    assert.doesNotMatch(a.doc.querySelector('#courseGrid').textContent, /Old result/);
    assert.equal(a.errors.length, 0);
  } finally {
    a.close();
  }
});
test('Course Library blocks duplicate create submissions', async () => {
  let count = 0, finish;
  const a = loadApp(6, {fetch: async(url, opts) => {
      if (opts.method === 'POST') {
        count++;
        return new Promise(resolve => {
          finish = () => resolve(jsonResponse({data: course('Created')}));
        });
      }
      return jsonResponse(url.endsWith('/health')?{ok: true}: {data: []});
    }});
  try {
    await tick();
    const f = a.doc.querySelector('#courseForm');
    a.doc.querySelector('#title').value = 'Demo course';
    a.doc.querySelector('#instructor').value = 'Demo Instructor';
    const submit = () => f.dispatchEvent(new a.window.Event('submit', {bubbles: true, cancelable: true}));
    submit();
    submit();
    await tick();
    assert.equal(count, 1);
    assert.equal(f.querySelector('button[type="submit"]').disabled, true);
    finish();
    await tick();
    assert.equal(f.querySelector('button[type="submit"]').disabled, false);
    assert.equal(a.errors.length, 0);
  } finally {
    a.close();
  }
});
