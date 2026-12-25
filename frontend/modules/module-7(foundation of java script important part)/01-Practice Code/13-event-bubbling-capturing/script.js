// LESSON 13: EVENT CAPTURING, TARGET PHASE, AND BUBBLING
// Click the nested button to observe the order in which listeners run.
// Capturing travels from outer ancestors toward the target; bubbling travels back out.

const outer = document.querySelector("#outer");
const middle = document.querySelector("#middle");
const inner = document.querySelector("#inner");
const log = document.querySelector("#log");

// This flag lets the demo turn propagation stopping on and off.
let stopPropagationEnabled = false;

// Add each event-phase message as a visible list item.
function write(message) {
  const item = document.createElement("li");
  item.textContent = message;
  log.append(item);
}

// The third argument `true` registers a capturing-phase listener.
outer.addEventListener("click", () => write("Outer — capture"), true);
middle.addEventListener("click", () => write("Middle — capture"), true);

// The innermost button is the event target in this demonstration.
inner.addEventListener("click", (event) => {
  write("Button — target phase");

  // Stop the event from continuing to ancestor listeners when enabled.
  if (stopPropagationEnabled) event.stopPropagation();
});

// These listeners use the default bubbling phase (third argument is false/omitted).
middle.addEventListener("click", () => write("Middle — bubble"));
outer.addEventListener("click", () => write("Outer — bubble"));

// Clear only the visual log; it does not change the propagation setting.
document.querySelector("#clear").addEventListener("click", () => log.replaceChildren());

// Toggle the demonstration flag, then explain what to click next.
document.querySelector("#stop").addEventListener("click", () => {
  stopPropagationEnabled = !stopPropagationEnabled;
  document.querySelector("#stop").textContent = stopPropagationEnabled
    ? "stopPropagation: ON"
    : "Toggle stopPropagation demo";
  write(`stopPropagation demo is ${stopPropagationEnabled ? "ON" : "OFF"}. Click the nested button.`);
});
