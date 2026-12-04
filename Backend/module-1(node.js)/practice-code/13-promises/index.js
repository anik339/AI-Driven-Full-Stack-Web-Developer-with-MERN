// বাংলা নোট: Promise resolve/reject, then/catch/finally।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// Promise represents a future result.
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
// .then executes only after successful resolution.
wait(100).then(() => console.log('100ms elapsed'))
  .catch((err) => console.error('Error:', err.message))
  .finally(() => console.log('Promise settled'));
// Rejected Promise must be handled.
Promise.reject(new Error('Sample rejection')).catch((err) => console.log('Handled:', err.message));
