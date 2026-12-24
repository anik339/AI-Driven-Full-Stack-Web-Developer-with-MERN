// Lesson 35: Indexes and Query Performance
// বাংলা: createIndex, unique index, compound index, explain executionStats.
db.students.createIndex({ email: 1 }, { unique: true }); // email unique index
 db.products.createIndex({ category: 1, price: -1 }); // compound index
 db.products.find({ category: 'Electronics' }).sort({ price: -1 }).explain('executionStats'); // query plan পরীক্ষা
// অপ্রয়োজনীয় index write ও storage cost বাড়ায়।
