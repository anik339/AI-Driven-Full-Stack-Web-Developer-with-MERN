// Challenge 15: Reference solution
// Task: Group students by department and count each group.
printjson(db.students.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]).toArray());
