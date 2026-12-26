// Problem 05: FizzBuzz
// Explanation: Print Fizz multiples of 3, Buzz multiples of 5, FizzBuzz for both.
// Tip: Try the challenge BEFORE looking at this answer.
function fizzBuzz(n) {
  return Array.from({length: n}, (_, i) => {
    const x = i + 1;
    return x % 15 === 0?'FizzBuzz': x % 3 === 0?'Fizz': x % 5 === 0?'Buzz': String(x);
  });
}
console.log(fizzBuzz(15).join(', '));
