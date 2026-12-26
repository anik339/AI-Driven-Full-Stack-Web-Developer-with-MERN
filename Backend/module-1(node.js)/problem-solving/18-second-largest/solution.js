// Problem 18: Second largest
// Explanation: Find second distinct largest number.
// Tip: Try the challenge BEFORE looking at this answer.
function secondLargest(list) {
  const sorted = [...new Set(list)].sort((a, b) => b - a);
  return sorted.length > 1?sorted[1]: null;
}
console.log(secondLargest([10, 8, 10, 3]));
