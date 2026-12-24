// Lesson 15: Query Operators: Comparison, Logical, Element and Evaluation
// বাংলা: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $and, $or, $exists, $type, $regex.
db.students.find({ age: { $gte: 20, $lt: 25 } }); // comparison: 20 থেকে 24
 db.students.find({ $or: [{ city: 'Dhaka' }, { active: false }] }); // logical OR
 db.students.find({ phone: { $exists: true } }); // element: field exists
 db.students.find({ name: { $regex: '^a', $options: 'i' } }); // evaluation: regex
