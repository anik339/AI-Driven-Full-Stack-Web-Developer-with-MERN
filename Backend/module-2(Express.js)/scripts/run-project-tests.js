// Reliable on Windows PowerShell: resolve five concrete test paths; avoid glob expansion.
const path = require('node:path');
const fs = require('node:fs');
const {spawnSync} = require('node:child_process');
const folder = path.resolve(__dirname, '../projects');
const files = fs.readdirSync(folder, {withFileTypes: true}).filter(d => d.isDirectory() && /^\d\d-/.test(d.name)).map(d => path.join(folder, d.name, 'app.test.js')).sort();
const p = spawnSync(process.execPath, ['--test', ...files], {stdio: 'inherit'});
if (p.error) {
  console.error(p.error);
  process.exit(1);
}
process.exitCode = p.status === null?1: p.status;
