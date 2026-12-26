// Problem 41: JSON round trip
// Explanation: Serialize an object then parse it back.
// Tip: Try the challenge BEFORE looking at this answer.
const input = {id: 1, tags: ['node', 'json']};
const serialized = JSON.stringify(input, null, 2);
const restored = JSON.parse(serialized);
console.log(restored);
