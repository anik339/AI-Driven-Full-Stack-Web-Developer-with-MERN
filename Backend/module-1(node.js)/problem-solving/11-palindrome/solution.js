// Problem 11: Palindrome
// Explanation: Ignore case and punctuation when checking palindromes.
// Tip: Try the challenge BEFORE looking at this answer.
function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}
console.log(isPalindrome('Never odd or even'));
