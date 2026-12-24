// Lesson 22: Select by Match Condition
// বাংলা: SQL WHERE-এর মতো MongoDB filter object.
db.students.find({ department: 'CSE' }); // WHERE department = 'CSE'
db.products.find({ price: { $gte: 1000 } }); // WHERE price >= 1000
