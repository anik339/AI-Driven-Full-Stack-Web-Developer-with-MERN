// বাংলা নোট: module.exports দিয়ে function export এবং require() দিয়ে import।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// require('./math') loads a LOCAL custom module.
const math = require('./math');
// add() is defined in math.js and exported using module.exports.
console.log('7 + 5 =', math.add(7, 5));
// Reuse the same function with different inputs.
console.log('4 * 6 =', math.multiply(4, 6));
