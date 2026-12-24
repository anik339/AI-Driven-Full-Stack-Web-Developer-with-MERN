// Lesson 14: Replace a Document using replaceOne()
// বাংলা: replaceOne সম্পূর্ণ document replace করে; update operators-এর পার্থক্য.
db.crud_demo.updateOne({ name: 'Rafi' }, { $setOnInsert: { name: 'Rafi', age: 24, city: 'Dhaka', active: true } }, { upsert: true }); // target record নিশ্চিত করো
const result = db.crud_demo.replaceOne( // matching document সম্পূর্ণ replace
  { name: 'Rafi' }, // filter
  { name: 'Rafi', age: 25, city: 'Rajshahi', active: true } // নতুন সম্পূর্ণ document
);
printjson(result); // matched ও modified count দেখো
