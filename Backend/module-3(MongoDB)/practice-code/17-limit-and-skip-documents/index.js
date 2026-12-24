// Lesson 17: Limit and Skip Documents
// বাংলা: limit, skip, cursor chaining এবং pagination caveat.
db.students.find({}).sort({ _id: 1 }).skip(5).limit(10); // page 2-এর 10টি record
// বড় dataset-এ deep skip ধীর হতে পারে; cursor/range pagination বিবেচনা করো।
