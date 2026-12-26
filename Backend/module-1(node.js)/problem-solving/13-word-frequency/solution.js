// Problem 13: Word frequency
// Explanation: Count each word in a sentence with Map.
// Tip: Try the challenge BEFORE looking at this answer.
function frequencies(text) {
  const result = new Map();
  for (const word of text.toLowerCase().match(/[a-z]+/g) || []) {
    result.set(word, (result.get(word) || 0 )+ 1);
  }
  return Object.fromEntries(result);
}
console.log(frequencies('Hello hello Node!'));
