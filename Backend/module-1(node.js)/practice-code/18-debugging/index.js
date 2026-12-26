// বাংলা নোট: console, console.table, debugger, node --inspect, node --check।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// Debug method 1: log checkpoints.
function findAverage(scores) {
  console.log('Input scores:', scores);
  // Debug method 2: inspect data in table form.
  console.table(scores.map((value, index) => ( {index, value})));
  if (!scores.length) return 0;
  const sum = scores.reduce((a, b) => a + b, 0);
  // Add debugger; then use node inspect or VS Code Run and Debug.
  debugger;
  return sum / scores.length;
}
console.log('Average:', findAverage([10, 20, 30]));
// Syntax check: node --check index.js
// VS Code: click next to a line number to set breakpoint; press F5.
