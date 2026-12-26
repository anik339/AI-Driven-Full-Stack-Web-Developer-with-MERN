// Problem 14: Title case
// Explanation: Capitalize first letter of every word.
// Tip: Try the challenge BEFORE looking at this answer.
function titleCase(text) {
  return text.toLowerCase().replace(/\b[a-z]/g, ch => ch.toUpperCase());
}
console.log(titleCase('hello node js'));
