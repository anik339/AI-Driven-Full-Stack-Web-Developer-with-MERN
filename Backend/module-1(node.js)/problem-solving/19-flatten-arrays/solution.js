// Problem 19: Flatten arrays
// Explanation: Flatten arbitrarily nested arrays.
// Tip: Try the challenge BEFORE looking at this answer.
function flatten(arr) {
  return arr.flat(Infinity);
}
console.log(flatten([1, [2, [3, 4]]]));
