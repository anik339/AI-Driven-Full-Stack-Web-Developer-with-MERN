// TOPIC 32: SET AND MAP COLLECTIONS
// Set stores unique values. Repeated values are ignored automatically.
const skills = new Set(["HTML", "CSS", "JavaScript", "CSS"]);
skills.add("React"); // Add a value if it is not already present.
skills.delete("HTML"); // Remove a value from the Set.

showSection("Set methods");
showResult("Unique skills", [...skills]); // Spread converts the Set into an array for display.
showResult("Has JavaScript", skills.has("JavaScript"));
showResult("Set size", skills.size);
showResult("Set keys", [...skills.keys()]);
showResult("Set entries", [...skills.entries()]);

// Set operations: union = values in either set; intersection = values in both;
// difference = values in the left set that are not in the right set.
const left = new Set([1, 2, 3]);
const right = new Set([3, 4, 5]);
// These implementations work in environments without the newer Set composition methods.
const union = new Set([...left, ...right]);
const intersection = new Set([...left].filter(value => right.has(value)));
const difference = new Set([...left].filter(value => !right.has(value)));
showResult("Union", [...union]);
showResult("Intersection", [...intersection]);
showResult("Difference (left - right)", [...difference]);

// Map stores key-value pairs; unlike object keys, Map keys can be any value type.
const userRoles = new Map();
userRoles.set("anik", "student");
userRoles.set("mentor", "teacher");
showSection("Map methods");
showResult("Get anik", userRoles.get("anik"));
showResult("Has mentor", userRoles.has("mentor"));
showResult("Map keys", [...userRoles.keys()]);
showResult("Map values", [...userRoles.values()]);
showResult("Map entries", [...userRoles.entries()]);
showResult("Map size", userRoles.size);
userRoles.delete("mentor");
showResult("After delete", [...userRoles]);
showNote("Set stores unique values. Map stores key-value pairs and allows keys of any type. Map and Set preserve insertion order.");
