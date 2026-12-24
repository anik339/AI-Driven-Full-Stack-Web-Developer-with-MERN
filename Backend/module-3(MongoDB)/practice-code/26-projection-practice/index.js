// Lesson 26: Projection Practice
// বাংলা: field include/exclude, nested field projection.
db.students.find({}, { name: 1, department: 1, 'address.city': 1, _id: 0 }); // nested field include
 db.products.find({}, { name: 1, price: 1, stock: 1 }); // _id default-এ থাকে
