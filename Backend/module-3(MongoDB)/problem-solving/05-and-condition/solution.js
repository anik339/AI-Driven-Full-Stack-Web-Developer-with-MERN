// Challenge 05: Reference solution
// Task: Find active CSE students.
printjson(db.students.find({ department: 'CSE', active: true }).toArray());
