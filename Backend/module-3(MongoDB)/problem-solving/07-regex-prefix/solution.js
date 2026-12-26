// Challenge 07: Reference solution
// Task: Find names starting with 'na', case-insensitively.
printjson(db.students.find({ name: { $regex: '^na', $options: 'i' } }).toArray());
