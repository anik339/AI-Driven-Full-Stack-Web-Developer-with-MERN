// বাংলা নোট: Sync code আগে; nextTick, Promise microtask, timer পরে। single-threaded JS, concurrent I/O.
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// Event-loop order: synchronous lines run before scheduled callbacks.
console.log('1. synchronous start');
// Timer callback runs in a later event-loop phase.
setTimeout(() => console.log('4. timer callback'), 0);
// Promise callback runs in the microtask queue.
Promise.resolve().then(() => console.log('3. promise microtask'));
// process.nextTick usually runs before Promise microtasks in CommonJS.
process.nextTick(() => console.log('2. nextTick callback'));
console.log('1b. synchronous end');
// Practice: predict output before executing.
