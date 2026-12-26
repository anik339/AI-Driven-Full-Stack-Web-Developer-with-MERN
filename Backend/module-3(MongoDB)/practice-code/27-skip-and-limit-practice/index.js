// Lesson 27: Skip and Limit Practice
// বাংলা: page number থেকে skip হিসাব, deterministic sorting.
const page = 2; // যে page চাই
const pageSize = 5; // প্রতি page-এ document
const offset = (page - 1 ) * pageSize; // কতগুলো document skip হবে
db.students.find({}).sort({ _id: 1 }).skip(offset).limit(pageSize); // নির্দিষ্ট page
