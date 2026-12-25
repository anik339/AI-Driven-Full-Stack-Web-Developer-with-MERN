// TOPIC 31: CHECKING OBJECT OWN PROPERTIES
// An own property belongs directly to the object; an inherited property comes from its prototype.
const student = {
  name: "Anik",
  course: "JavaScript",
  hasOwnProperty: "This key shadows the method"
};

// Create an object whose prototype provides inheritedRole.
const prototype = { inheritedRole: "Learner" };
const profile = Object.assign(Object.create(prototype), student);

showSection("Own-property checks");
showResult("Object.keys", Object.keys(profile)); // Own enumerable keys only.
showResult("Object.values", Object.values(profile));
showResult("Object.entries", Object.entries(profile));
showResult("Object.hasOwn name", Object.hasOwn(profile, "name"));
showResult("Object.hasOwn inheritedRole", Object.hasOwn(profile, "inheritedRole"));

// The object's own hasOwnProperty value shadows the usual prototype method.
// Calling profile.hasOwnProperty("name") would therefore fail in this example.
// Object.prototype.hasOwnProperty.call works without trusting the object's property.
showResult("Safe hasOwnProperty call", Object.prototype.hasOwnProperty.call(profile, "name"));
showNote("Object.hasOwn checks direct properties only, not inherited ones. Prefer Object.hasOwn() in modern JavaScript; use the safe call pattern when supporting older environments.");
