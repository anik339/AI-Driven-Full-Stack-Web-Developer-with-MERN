// Problem 02: Sum two arguments
// Explanation: Add two numbers entered from the terminal.
// Tip: Try the challenge BEFORE looking at this answer.
// Convert strings to numeric values before addition.
const [a, b] = (process.argv.length > 2?process.argv.slice(2): ['10', '20']).map(Number);
if (![a, b].every(Number.isFinite)) {
  console.log('Usage: node solution.js 10 20');
  process.exitCode = 1;
}
else console.log('Total:', a + b);
