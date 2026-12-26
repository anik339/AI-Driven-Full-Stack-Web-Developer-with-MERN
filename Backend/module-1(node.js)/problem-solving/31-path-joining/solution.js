// Problem 31: Path joining
// Explanation: Join a platform-independent file path.
// Tip: Try the challenge BEFORE looking at this answer.
const path = require('node:path');
console.log(path.join(__dirname, 'notes', 'today.txt'));
