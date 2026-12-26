// Problem 09: Greatest common divisor
// Explanation: Compute GCD using Euclid’s algorithm.
// Tip: Try the challenge BEFORE looking at this answer.
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}
console.log('GCD:', gcd(54, 24));
