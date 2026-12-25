// TOPIC 30: RECURSIVE FUNCTIONS
// Recursion means a function calls itself to solve a smaller version of a task.
function factorial(number) {
  // Base case: stop calling the function when the input reaches 0 or 1.
  if (number <= 1) return 1;

  // Recursive case: multiply by the result for the next smaller number.
  return number * factorial(number - 1);
}

function countdown(number) {
  // Base case: return a final marker so recursion eventually stops.
  if (number <= 0) return ["Done"];

  // Recursive case: keep the current number, then append the smaller countdown.
  return [number, ...countdown(number - 1)];
}

showSection("Recursive functions");
showResult("factorial(5)", factorial(5));
showResult("countdown(4)", countdown(4));
showResult("factorial(0)", factorial(0));
showNote("Every recursive function needs a reachable base case. For untrusted input, validate the type/range and consider an iterative solution for very deep recursion.");
