// Lesson 24: Pattern Matching with Regular Expressions
// বাংলা: regex anchor, case-insensitive search, prefix vs contains.
db.students.find({ name: { $regex: '^na', $options: 'i' } }); // na দিয়ে শুরু, case-insensitive
 db.students.find({ email: { $regex: '@example\\.com$', $options: 'i' } }); // domain suffix match
// Leading wildcard regex বড় collection-এ index ব্যবহার নাও করতে পারে।
