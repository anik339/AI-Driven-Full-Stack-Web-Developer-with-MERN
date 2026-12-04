// বাংলা নোট: process, Buffer, console, timers এবং __dirname (CommonJS) ব্যবহার শেখা।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// process: current Node.js process details.
console.log('Platform:', process.platform);
// __dirname: this JavaScript file's own folder (CommonJS only).
console.log('This file folder:', __dirname);
// Buffer: bytes hold করে (binary data).
const message = Buffer.from('Node.js');
console.log('Bytes:', [...message]);
console.log('Decoded:', message.toString('utf8'));
// setTimeout runs once after the given approximate delay.
const timer = setTimeout(() => console.log('Timer finished'), 50);
// clearTimeout(timer) could cancel the scheduled callback.
