// Problem 27: Password strength
// Explanation: Check minimum length and character variety.
// Tip: Try the challenge BEFORE looking at this answer.
function strength(s) {
  return {length: s.length >= 8, upper: /[A-Z]/.test(s), lower: /[a-z]/.test(s), digit: /\d/.test(s), symbol: /[^\w]/.test(s)};
}
console.log(strength('Abcd1234!'));
