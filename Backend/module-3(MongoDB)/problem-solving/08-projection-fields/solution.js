// Challenge 08: Reference solution
// Task: Return only name, email and department; hide _id.
printjson(db.students.find({}, { name: 1, email: 1, department: 1, _id: 0 }).toArray());
