const path = require('node:path');

// বাংলা: এক জায়গায় configuration রাখলে পরে সহজে পরিবর্তন করা যায়।
const port = Number(process.env.PORT ?? 4500);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error('PORT must be an integer between 0 and 65535.');
}

// TASK_DATA_FILE is optional; a relative path is resolved from the project root.
const root = path.resolve(__dirname, '..');
const dataFile = process.env.TASK_DATA_FILE
  ? path.resolve(root, process.env.TASK_DATA_FILE)
  : path.join(root, 'data', 'tasks.json');

module.exports = { port, root, dataFile };
