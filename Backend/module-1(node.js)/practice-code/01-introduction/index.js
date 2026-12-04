// বাংলা নোট: Node.js হলো browser-এর বাইরে JavaScript চালানোর runtime। version, cwd, args বুঝবে.
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// 01: Node.js introduction. Run: node index.js
// console.log() terminal-এ text দেখায়।
console.log('Hello! Welcome to Node.js practice.');
// process.version থেকে Node.js version পাওয়া যায়।
console.log('Node version:', process.version);
// process.cwd() হলো terminal-এর বর্তমান working folder।
console.log('Working directory:', process.cwd());
// process.argv হলো command-line-এর argument array।
const learner = process.argv[2] || 'Student';
console.log(`Hello, ${learner}!`);
// Practice: node index.js Anik
