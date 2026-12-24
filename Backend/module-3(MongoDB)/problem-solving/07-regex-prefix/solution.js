// Challenge 07: Reference solution
// Task: Find names starting with 'na', case-insensitively.
db.students.find({ name: { $regex: '^na', $options: 'i' } });
