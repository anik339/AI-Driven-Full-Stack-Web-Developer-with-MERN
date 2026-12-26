// Problem 06: Factorial
// Explanation: Compute n! iteratively.
// Tip: Try the challenge BEFORE looking at this answer.
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error('n must be a nonnegative integer');
  let total = 1;
  for (let i = 2; i <= n; i++) total *= i;
  return total;
}
console.log('5! =', factorial(5));
