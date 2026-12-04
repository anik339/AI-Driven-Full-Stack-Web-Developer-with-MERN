// বাংলা নোট: Callback হলো অন্য function-এ argument হিসেবে পাঠানো function। error-first convention শেখা।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// executeTask receives another function named callback.
function executeTask(a, b, callback) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    return callback(new Error('Both inputs must be numbers'));
  }
  callback(null, a + b); // error-first: null means no error.
}
executeTask(10, 20, (err, result) => {
  if (err) return console.error('Failed:', err.message);
  console.log('Total:', result);
});
executeTask('wrong', 2, (err) => console.log('Expected error:', err.message));
