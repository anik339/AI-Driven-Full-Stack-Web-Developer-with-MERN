// TOPIC 29: GENERATOR FUNCTIONS
// A generator is a function that can pause and resume while producing values.
// Calling it returns an iterator; it does not run the whole body immediately.
function* createTicketNumbers(start) {
  let current = start; // Keep track of the next ticket number.

  // The loop yields three ticket numbers, one value per next() call.
  while (current <= start + 2) {
    yield `T-${current}`; // Pause here and return this value to the caller.
    current += 1; // Continue from here when the caller asks for the next value.
  }
}

const tickets = createTicketNumbers(101);
showSection("Generator function");
// Each next() call resumes the generator until the next yield or completion.
showResult("First next()", tickets.next());
showResult("Second next()", tickets.next());
showResult("Third next()", tickets.next());
showResult("After the final yield", tickets.next());

// Generators are iterable, so spread and for...of can consume their values.
function* skillNames() {
  yield "HTML";
  yield "CSS";
  yield "JavaScript";
}
const skills = [...skillNames()]; // Collect every yielded value into an array.
showResult("Collected skills", skills);
showNote("yield pauses the generator. Calling next() resumes it. A completed generator stays completed.");
