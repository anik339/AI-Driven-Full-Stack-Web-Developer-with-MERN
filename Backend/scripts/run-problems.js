'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const base = path.join(__dirname, '..', 'module-1(node.js)', 'problem-solving');
const files = fs.readdirSync(base, {withFileTypes: true}).filter(item => item.isDirectory()).sort().map(d => path.join(base, d.name, 'solution.js'));
let passed = 0, failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, [file], {encoding: 'utf8', timeout: 3000});
  const ok = result.status === 0 && !result.error;
  console.log(`${ok?'PASS': 'FAIL'} ${path.basename(path.dirname(file))}`);
  if (!ok) {
    failed++;
    console.error(result.stderr || result.error?.message || result.stdout);
  } else passed++;
}
console.log(`Completed: ${passed} passed, ${failed} failed (total ${files.length})`);
if (failed) process.exitCode = 1;
