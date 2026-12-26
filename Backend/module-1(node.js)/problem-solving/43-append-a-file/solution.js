// Problem 43: Append a file
// Explanation: Append text to an existing temporary file.
// Tip: Try the challenge BEFORE looking at this answer.
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
async function run() {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'node-append-'));
  try {
    const file = path.join(dir, 'log.txt');
    await fs.writeFile(file, 'first\n');
    await fs.appendFile(file, 'second\n');
    console.log((await fs.readFile(file, 'utf8')).trim());
  } finally {
    await fs.rm(dir, {recursive: true, force: true});
  }
}
run().catch (console.error);
