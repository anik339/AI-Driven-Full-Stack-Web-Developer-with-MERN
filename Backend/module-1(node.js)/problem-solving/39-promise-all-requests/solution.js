// Problem 39: Promise.all requests
// Explanation: Run independent fake async tasks concurrently.
// Tip: Try the challenge BEFORE looking at this answer.
const job = (label, ms) => new Promise(resolve => setTimeout(() => resolve(label), ms));
Promise.all([job('A', 25), job('B', 10), job('C', 15)]).then(console.log);
