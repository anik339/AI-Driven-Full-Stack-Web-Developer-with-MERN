// Problem 12: Count vowels
// Explanation: Count vowels in an English phrase.
// Tip: Try the challenge BEFORE looking at this answer.
function countVowels(s) {
  return (s.match(/[aeiou]/gi) || []).length;
}
console.log('Education:', countVowels('Education'));
