// Audit only the completed frontend scope; backend assignments are excluded.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { parse } = require('parse5');
const root = path.resolve(__dirname, '../..');
const scopes = ['frontend', 'Problem-Solving', 'Assignment', 'Frontend-Projects'];
const ignored = new Set(['node_modules', '.git', 'coverage', 'Multer-File-Upload-Express']);
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.isFile()) files.push(absolute);
  }
}
scopes.forEach(scope => walk(path.join(root, scope)));
const errors = [];
let htmlCount = 0, jsCount = 0;
const label = f => path.relative(root, f);
for (const file of files) {
  if (file.endsWith('.html')) {
    htmlCount++;
    const tree = parse(fs.readFileSync(file, 'utf8')), ids = new Set();
    let hasTitle = false, hasLang = false;
    function visit(node) {
      const attrs = Object.fromEntries((node.attrs || []).map(attr => [attr.name, attr.value]));
      if (node.tagName === 'html' && attrs.lang?.trim()) hasLang = true;
      if (node.tagName === 'title' && node.childNodes?.some(child => child.value?.trim())) hasTitle = true;
      if (attrs.id) {
        if (ids.has(attrs.id)) errors.push(label(file) + ': duplicate id ' + attrs.id);
        ids.add(attrs.id);
      }
      for (const key of ['src', 'href', 'poster', 'action']) {
        const value = attrs[key]?.trim();
        if (!value || /^(#|\/|[a-z][a-z0-9+.-]*:)/i.test(value)) continue;
        const relative = value.split(/[?#]/)[0];
        if (!relative) continue;
        try {
          if (!fs.existsSync(path.resolve(path.dirname(file), decodeURIComponent(relative)))) errors.push(label(file) + ': missing local ' + key + ' ' + value);
        } catch {
          errors.push(label(file) + ': invalid URL ' + value);
        }
      }
      for (const child of node.childNodes || []) visit(child);
    }
    visit(tree);
    if (!hasTitle) errors.push(label(file) + ': missing document title');
    if (!hasLang) errors.push(label(file) + ': missing document language');
  }
  if (/\.(js|cjs|mjs)$/.test(file)) {
    jsCount++;
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    if (result.status !== 0) errors.push(label(file) + ': JavaScript syntax failed\n' + result.stderr);
  }
}
console.log('HTML files:', htmlCount, '| JavaScript files:', jsCount, '| errors:', errors.length);
if (errors.length) {
  errors.forEach(error => console.error(error));
  process.exitCode = 1;
}
else console.log('PASS: document language/title, duplicate IDs, local links and JavaScript syntax. Visual QA is separate.');
