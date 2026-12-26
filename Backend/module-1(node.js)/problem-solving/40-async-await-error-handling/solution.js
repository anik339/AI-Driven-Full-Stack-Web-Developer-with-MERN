// Problem 40: Async/await error handling
// Explanation: Catch a rejected promise with try/catch.
// Tip: Try the challenge BEFORE looking at this answer.
async function getRecord(id) {
  if (!id) throw new Error('Missing ID');
  return {id};
}
async function main() {
  try {
    console.log(await getRecord(''));
  } catch (err) {
    console.log('Handled:', err.message);
  }
}
main();
