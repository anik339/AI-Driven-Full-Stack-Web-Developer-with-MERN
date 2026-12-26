// Problem 17: Min and max
// Explanation: Find smallest and largest values without sorting.
// Tip: Try the challenge BEFORE looking at this answer.
function minMax(list) {
  if (!list.length) return null;
  return {min: Math.min(...list), max: Math.max(...list)};
}
console.log(minMax([5, 9, 2, 7]));
