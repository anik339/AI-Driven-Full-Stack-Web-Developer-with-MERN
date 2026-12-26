// Challenge 04: Reference solution
// Task: Find students who live in Dhaka or Khulna.
printjson(db.students.find({ city: { $in: ['Dhaka', 'Khulna'] } }).toArray());
