// Challenge 10: Reference solution
// Task: Return page 2 when page size is 3.
printjson(db.students.find({}).sort({ _id: 1 }).skip(3).limit(3).toArray());
