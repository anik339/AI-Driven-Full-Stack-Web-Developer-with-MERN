// Problem 04: Leap year
// Explanation: Decide whether a year is leap, respecting century rules.
// Tip: Try the challenge BEFORE looking at this answer.
function isLeap(y) {
  return y % 400 === 0 || ( y % 4 === 0 && y % 100 !== 0);
}
console.log('2000:', isLeap(2000));
console.log('1900:', isLeap(1900));
