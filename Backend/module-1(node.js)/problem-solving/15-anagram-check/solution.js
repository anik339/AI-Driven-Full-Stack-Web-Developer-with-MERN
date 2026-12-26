// Problem 15: Anagram check
// Explanation: Determine whether two English words have same letters.
// Tip: Try the challenge BEFORE looking at this answer.
function normalize(text) {
  return text.toLowerCase().replace(/[^a-z]/g, '').split('').sort().join('');
}
console.log(normalize('listen') === normalize('silent'));
