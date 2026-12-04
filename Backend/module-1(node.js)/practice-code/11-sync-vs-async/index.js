// বাংলা নোট: I/O wait করলে blocking; asynchronous method event-loop-কে অন্য কাজ করতে দেয়।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, 'sample.txt');
// Sync read blocks execution until file is read.
console.log('A. sync before');
console.log('B. sync data:', fs.readFileSync(file, 'utf8').trim());
console.log('C. sync after');
// Async read starts I/O and calls back later.
console.log('D. async before');
fs.readFile(file, 'utf8', (err, data) => {
  if (err) return console.error(err.message);
  console.log('F. async result:', data.trim());
});
console.log('E. async after (does not wait for callback)');
