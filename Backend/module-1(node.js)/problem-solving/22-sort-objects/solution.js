// Problem 22: Sort objects
// Explanation: Sort products by ascending price without mutation.
// Tip: Try the challenge BEFORE looking at this answer.
const products = [{name: 'B', price: 40}, {name: 'A', price: 10}, {name: 'C', price: 25}];
console.log([...products].sort((a, b) => a.price - b.price));
