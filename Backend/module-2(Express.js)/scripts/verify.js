const {spawnSync} = require('node:child_process');
const fs = require('node:fs'), path = require('node:path');
const moduleDir = path.resolve(__dirname, '..');
const lessonDir = path.join(moduleDir, 'practice-code'), problemDir = path.join(moduleDir, 'problem-solving'), projectDir = path.join(moduleDir, 'projects');
const lessons = fs.readdirSync(lessonDir, {withFileTypes: true}).filter(x => x.isDirectory() && /^\d\d-/.test(x.name));
const problems = fs.readdirSync(problemDir, {withFileTypes: true}).filter(x => x.isDirectory() && /^\d\d-/.test(x.name));
const projects = fs.readdirSync(projectDir, {withFileTypes: true}).filter(x => x.isDirectory() && /^\d\d-/.test(x.name));
if (lessons.length !== 30 || problems.length !== 60 || projects.length !== 6) throw new Error(`Expected 30/60/6; got ${lessons.length}/${problems.length}/${projects.length}`);
let passed = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name === '__MACOSX' || entry.name.startsWith('._')) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.js')) {
      const check = spawnSync(process.execPath, ['--check', p], {encoding: 'utf8'});
      if (check.status !== 0) throw new Error(`${p}: ${check.stderr}`);
      passed++;
    }
  }
}
walk(moduleDir);
for (const d of lessons) for (const f of ['index.js', 'README.md', 'requests.http']) if (!fs.existsSync(path.join(lessonDir, d.name, f))) throw Error(`Missing ${f}: ${d.name}`);
for (const d of problems) for (const f of ['solution.js', 'challenge.js', 'case.json', 'README.md']) if (!fs.existsSync(path.join(problemDir, d.name, f))) throw Error(`Missing ${f}: ${d.name}`);
for (const d of projects) {
  const required = d.name === '06-course-library-api'?['server.js', 'src/app.js', 'app.test.js', 'README.md', 'src/middleware/uploadMiddleware.js']: ['server.js', 'src/app.js', 'app.test.js', 'public/index.html', 'README.md'];
  for (const f of required) if (!fs.existsSync(path.join(projectDir, d.name, f))) throw Error(`Missing ${f}: ${d.name}`);
}
console.log(`PASS: ${lessons.length} lessons, ${problems.length} problems, ${projects.length} projects, ${passed} JavaScript files syntax-checked.`);
console.log('To run real API tests: npm install && npm run express:problems:all && npm run express:test');
