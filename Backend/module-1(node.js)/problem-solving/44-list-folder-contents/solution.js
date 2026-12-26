// Problem 44: List folder contents
// Explanation: Read a safe directory and list filenames.
// Tip: Try the challenge BEFORE looking at this answer.
const fs = require('node:fs/promises');
fs.readdir(__dirname).then(names => console.log(names.sort())).catch (console.error);
