// Problem 07: Fibonacci
// Explanation: Generate the first N Fibonacci numbers.
// Tip: Try the challenge BEFORE looking at this answer.
function fibonacci(count) {
  const result = [];
  let a = 0, b = 1;
  for (let i = 0; i < count; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
}
console.log(fibonacci(8));
