// Challenge 02: Reference solution
// Task: Find only students whose active field is true.
printjson(db.students.find({ active: true }).toArray());
