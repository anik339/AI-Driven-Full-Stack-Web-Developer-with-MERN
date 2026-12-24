// Lesson 11: Update One and Update Many Documents
// বাংলা: updateOne, updateMany, matchedCount, modifiedCount.
const one = db.students.updateOne({ email: 'nayeem@example.com' }, { $set: { active: false } }); // একটি student update
printjson(one); // matchedCount ও modifiedCount দেখো
const many = db.students.updateMany({ department: 'CSE' }, { $set: { faculty: 'Engineering' } }); // সব CSE student update
printjson(many); // update summary
