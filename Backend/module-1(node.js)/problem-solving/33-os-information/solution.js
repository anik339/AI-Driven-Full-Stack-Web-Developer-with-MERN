// Problem 33: OS information
// Explanation: Read platform, architecture and CPU count.
// Tip: Try the challenge BEFORE looking at this answer.
const os = require('node:os');
console.log({platform: os.platform(), arch: os.arch(), cpus: os.cpus().length});
