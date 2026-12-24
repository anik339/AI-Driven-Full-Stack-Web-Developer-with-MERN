// Lesson 09: Read Data with find() and findOne()
// বাংলা: find, findOne, cursor, pretty, exact match.
print('All students:');
db.students.find({}).pretty(); // সব student document
print('One active student:');
printjson(db.students.findOne({ active: true })); // প্রথম matching document
