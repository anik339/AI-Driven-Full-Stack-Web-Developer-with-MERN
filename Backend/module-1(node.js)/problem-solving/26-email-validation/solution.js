// Problem 26: Email validation
// Explanation: Use a simple demonstration pattern to check email shape.
// Tip: Try the challenge BEFORE looking at this answer.
// Basic format check ONLY; real email validation needs more rules.
function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
console.log(isEmail('user@example.com'), isEmail('bad-email'));
