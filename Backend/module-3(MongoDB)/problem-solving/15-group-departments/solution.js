// Challenge 15: Reference solution
// Task: Group students by department and count each group.
db.students.aggregate([{ $group: { _id: '$department', count: { $sum: 1 } } }]);
