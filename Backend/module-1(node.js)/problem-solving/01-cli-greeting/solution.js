// Problem 01: CLI greeting
// Explanation: Read a command-line name and print a greeting.
// Tip: Try the challenge BEFORE looking at this answer.
// process.argv[2] is the first custom CLI argument.
const name = process.argv[2] || 'Student';
console.log(`Hello, ${name}!`);
