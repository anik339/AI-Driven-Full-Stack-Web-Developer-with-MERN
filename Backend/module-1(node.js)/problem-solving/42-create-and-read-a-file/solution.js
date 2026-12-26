// Problem 42: Create and read a file
// Explanation: Create, read and clean up a temporary file.
// Tip: Try the challenge BEFORE looking at this answer.
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
async function run() {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'node-problem-'));
  try {
    const file = path.join(dir, 'hello.txt');
    await fs.writeFile(file, 'Hello file!');
    console.log(await fs.readFile(file, 'utf8'));
  } finally {
    await fs.rm(dir, {recursive: true, force: true});
  }
}
run().catch (console.error);
