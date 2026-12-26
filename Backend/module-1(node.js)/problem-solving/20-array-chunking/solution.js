// Problem 20: Array chunking
// Explanation: Split items into groups of given size.
// Tip: Try the challenge BEFORE looking at this answer.
function chunk(arr, size) {
  if (size <= 0) throw new Error('size must be positive');
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
console.log(chunk([1, 2, 3, 4, 5], 2));
