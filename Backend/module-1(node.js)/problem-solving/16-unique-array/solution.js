// Problem 16: Unique array
// Explanation: Remove duplicate values while keeping order.
// Tip: Try the challenge BEFORE looking at this answer.
const unique = arr => [...new Set(arr)];
console.log(unique([1, 2, 2, 3, 1]));
