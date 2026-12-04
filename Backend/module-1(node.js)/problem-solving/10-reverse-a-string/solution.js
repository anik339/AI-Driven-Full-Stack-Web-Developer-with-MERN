// Problem 10: Reverse a string
// Explanation: Reverse a string including Unicode code points.
// Tip: Try the challenge BEFORE looking at this answer.
// Array.from works with Unicode code points better than split('').
const reverse = text => Array.from(text).reverse().join('');
console.log(reverse('Node'));
