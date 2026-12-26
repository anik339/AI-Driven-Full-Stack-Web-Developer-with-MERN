// Challenge 01: Reference solution
// Task: Return all documents from the students collection.
printjson(db.students.find({}).toArray());
