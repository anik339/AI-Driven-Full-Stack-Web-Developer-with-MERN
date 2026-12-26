'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.join(__dirname, '..', 'module-1(node.js)');
const folders = {
  lessons: path.join(root, 'practice-code'),
  problems: path.join(root, 'problem-solving'),
  projects: path.join(root, 'projects')
};
const expected = {lessons: 18, problems: 50, projects: 5};
let bad = 0;
for (const [key, dir] of Object.entries(folders)) {
  const sub = fs.readdirSync(dir, {withFileTypes: true}).filter(d => d.isDirectory());
  console.log(`${key}: ${sub.length} (expected ${expected[key]})`);
  if (sub.length !== expected[key]) bad++;
  for (const entry of sub) {
    const base = path.join(dir, entry.name);
    const files = key === 'lessons'?['index.js', 'README.md']: key === 'problems'?['README.md', 'challenge.js', 'solution.js']: ['README.md', 'server.js', 'src/http.js', 'src/domain.js', 'test/app.test.js', 'public/index.html'];
    for (const file of files) if (!fs.existsSync(path.join(base, file))) {
      bad++;
      console.error('Missing:', path.join(base, file));
    }
    for (const file of files.filter(f => f.endsWith('.js'))) {
      const result = spawnSync(process.execPath, ['--check', path.join(base, file)], {encoding: 'utf8'});
      if (result.status !== 0) {
        bad++;
        console.error('Syntax error:', path.join(base, file), result.stderr);
      }
    }
  }
}
console.log(bad?`Verification FAILED: ${bad} issues`: 'All expected lesson, problem and project files present; JavaScript syntax checks passed.');
if (bad) process.exitCode = 1;
