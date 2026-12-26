// Challenge 03: Reference solution
// Task: Find students whose age is from 21 through 24, inclusive.
printjson(db.students.find({ age: { $gte: 21, $lte: 24 } }).toArray());
