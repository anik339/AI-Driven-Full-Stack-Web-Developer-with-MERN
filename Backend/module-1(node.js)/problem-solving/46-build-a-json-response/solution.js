// Problem 46: Build a JSON response
// Explanation: Create a reusable JSON response helper.
// Tip: Try the challenge BEFORE looking at this answer.
function jsonResponse(status, data) {
  return {status, headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)};
}
console.log(jsonResponse(200, {ok: true}));
