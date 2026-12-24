// Lesson 23: Select by Match Condition with AND / OR
// বাংলা: implicit AND, $and, $or, $nor, $not.
db.students.find({ department: 'CSE', active: true }); // implicit AND
 db.students.find({ $and: [{ age: { $gte: 20 } }, { city: 'Dhaka' }] }); // explicit AND
 db.students.find({ $or: [{ city: 'Dhaka' }, { city: 'Khulna' }] }); // OR
