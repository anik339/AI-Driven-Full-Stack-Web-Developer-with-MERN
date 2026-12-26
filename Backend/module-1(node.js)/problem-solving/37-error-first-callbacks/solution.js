// Problem 37: Error-first callbacks
// Explanation: Return an error or result through a callback.
// Tip: Try the challenge BEFORE looking at this answer.
function divide(a, b, cb) {
  if (b === 0) return cb(new Error('Cannot divide by zero'));
  cb(null, a / b);
}
divide(8, 2, (err, result) => console.log(err?.message ?? result));
divide(4, 0, (err, result) => console.log(err?.message ?? result));
