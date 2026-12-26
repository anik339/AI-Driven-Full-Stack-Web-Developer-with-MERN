// Problem 38: Promise delay
// Explanation: Wait with a Promise rather than blocking.
// Tip: Try the challenge BEFORE looking at this answer.
// Promise resolves after a timer fires.
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
wait(30).then(() => console.log('Done waiting'));
