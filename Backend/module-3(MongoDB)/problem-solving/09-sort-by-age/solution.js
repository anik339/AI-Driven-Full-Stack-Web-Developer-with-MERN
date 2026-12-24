// Challenge 09: Reference solution
// Task: Sort students by age descending, then _id ascending.
db.students.find({}).sort({ age: -1, _id: 1 });
