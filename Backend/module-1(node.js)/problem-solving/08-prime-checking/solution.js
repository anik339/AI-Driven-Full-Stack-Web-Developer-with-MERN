// Problem 08: Prime checking
// Explanation: Check primality with square-root optimization.
// Tip: Try the challenge BEFORE looking at this answer.
function isPrime(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}
console.log('29:', isPrime(29), '30:', isPrime(30));
