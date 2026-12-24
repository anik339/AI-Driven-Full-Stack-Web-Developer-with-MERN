// Lesson 16: Sort Documents using sort()
// বাংলা: ascending 1, descending -1, stable sort tie-breaker.
db.students.find({}).sort({ age: 1, _id: 1 }); // বয়স ছোট থেকে বড়
 db.students.find({}).sort({ createdAt: -1, _id: -1 }); // নতুন আগে; tie-breaker _id
