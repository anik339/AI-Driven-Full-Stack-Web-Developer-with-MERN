// Run 60 independent Express APIs sequentially on random free ports.
// Each problem has a case.json containing expected status, body and optional headers.
// This tests PROVIDED solutions, not a learner's TODO challenge files.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const base = path.resolve(__dirname, '..', 'problem-solving');
const folders = fs.readdirSync(base, { withFileTypes: true }).filter(x => x.isDirectory()).map(x => x.name).sort();
const showOutput = process.argv.includes('--outputs');
(async () => {
  let passed = 0, failed = 0;
  for (const folder of folders) {
    const dir = path.join(base, folder);
    const test = JSON.parse(fs.readFileSync(path.join(dir, 'case.json'), 'utf8'));
    const app = require(path.join(dir, 'solution.js'));
    const server = await new Promise((resolve, reject) => {
      const listener = app.listen(0, '127.0.0.1');
      listener.once('listening', () => resolve(listener));
      listener.once('error', reject);
    });
    try {
      const endpoint = `http://127.0.0.1:${server.address().port}${test.url}`;
      const hasBody = test.body !== null;
      let requestBody;
      const requestHeaders = { ...test.headers };
      if (test.form) {
        const form = new FormData();
        for (const field of test.form) {
          form.append(field.name, new Blob([field.content], { type: field.type }), field.filename);
        }
        requestBody = form; // fetch adds the multipart boundary automatically.
      } else if (hasBody) {
        requestHeaders['content-type'] = 'application/json';
        requestBody = JSON.stringify(test.body);
      }
      const response = await fetch(endpoint, {
        method: test.method, redirect: 'manual',
        headers: requestHeaders,
        ...(requestBody !== undefined ? { body: requestBody } : {})
      });
      const txt = await response.text();
      let actual;
      try {
        actual = JSON.parse(txt);
      } catch {
        actual = txt;
      }
      assert.equal(response.status, test.status, `expected status ${test.status}`);
      assert.deepEqual(actual, test.expected, `unexpected body for ${folder}`);
      for (const [key, val] of Object.entries(test.response_headers || {})) {
        assert.equal(response.headers.get(key), val, `header ${key}`);
      }
      for (const [key, fragment] of Object.entries(test.response_header_includes || {})) {
        assert.ok((response.headers.get(key) || '').includes(fragment), `header ${key} should include ${fragment}`);
      }
      passed++;
      console.log(`PASS ${folder} - HTTP ${response.status}`);
      if (showOutput) console.log('  RESPONSE:', JSON.stringify(actual, null, 2).split('\n').join('\n  '));
    } catch (err) {
      failed++;
      console.error(`FAIL ${folder}: ${err.message}`);
      if (showOutput) console.error('  (Check solution.js and case.json)');
    } finally {
      await new Promise(r => server.close(r));
    }
  }
  console.log(`Completed: ${passed} passed, ${failed} failed (total ${folders.length})`);
  if (failed) process.exitCode = 1;
})().catch (err => {
  console.error(err);
  process.exitCode = 1;
});
