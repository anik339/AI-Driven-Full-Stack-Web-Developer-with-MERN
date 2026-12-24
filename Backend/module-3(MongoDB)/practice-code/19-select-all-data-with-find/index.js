// Lesson 19: Select All Data with find({})
// বাংলা: SQL SELECT * FROM equivalent, filter ছাড়া find এবং cursor.
db.students.find({}); // SQL: SELECT * FROM students
print('Total students:', db.students.countDocuments({})); // ফলাফলের সংখ্যা আলাদাভাবে
