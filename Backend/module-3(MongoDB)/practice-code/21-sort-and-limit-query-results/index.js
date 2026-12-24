// Lesson 21: Sort and Limit Query Results
// বাংলা: sort এবং limit একসাথে ব্যবহার, deterministic ordering এবং practical query.
db.students.find({ active: true }).sort({ age: -1, _id: 1 }).limit(5); // active student-এর মধ্যে বয়সে বড় 5 জন
 db.products.find({ category: 'Electronics' }).sort({ price: 1 }).limit(3); // কম দামের 3টি electronics
