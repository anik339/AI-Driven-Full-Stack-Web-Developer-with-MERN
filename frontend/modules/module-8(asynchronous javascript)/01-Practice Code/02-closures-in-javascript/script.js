// The returned methods keep access to count after createCounter() finishes.
function createCounter() {
  let count = 0; // Private state: not directly accessible outside.
  return {
    increment() { return ++count; },
    decrement() { return --count; },
    getValue() { return count; }
  };
}
let counter = createCounter();

document.querySelector("#run").addEventListener("click", () => {
  document.querySelector("#out").textContent =
    `Private counter value: ${counter.increment()}`;
});
document.querySelector("#reset").addEventListener("click", () => {
  // Reassign the variable to a fresh closure so the visible counter really resets.
  counter = createCounter();
  document.querySelector("#out").textContent = "Counter reset to 0.";
});

// Each call to createCounter() creates a separate private count variable.


