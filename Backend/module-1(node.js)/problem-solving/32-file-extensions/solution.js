// Problem 32: File extensions
// Explanation: Extract filename and extension with path.
// Tip: Try the challenge BEFORE looking at this answer.
const path = require('node:path');
const file = '/tmp/docs/report.pdf';
console.log({base: path.basename(file), ext: path.extname(file)});
