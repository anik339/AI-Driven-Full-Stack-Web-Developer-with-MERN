// Challenge 06: Reference solution
// Task: Find students from Dhaka or students older than 24.
printjson(db.students.find({ $or: [{ city: 'Dhaka' }, { age: { $gt: 24 } }] }).toArray());
