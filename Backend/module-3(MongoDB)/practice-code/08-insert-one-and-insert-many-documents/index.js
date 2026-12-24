// Lesson 08: Insert One and Insert Many Documents
// বাংলা: insertOne, insertMany, _id, ordered insert.
db.crud_demo.deleteMany({}); // আগের demo data পরিষ্কার
const one = db.crud_demo.insertOne({ name: 'Nadia', age: 22, city: 'Dhaka', active: true }); // একটি document insert
print('Inserted one:', one.insertedId); // তৈরি হওয়া _id
const many = db.crud_demo.insertMany([ // একাধিক document insert
  { name: 'Rafi', age: 24, city: 'Chattogram', active: true }, // document 1
  { name: 'Mina', age: 21, city: 'Khulna', active: false }, // document 2
  { name: 'Sakib', age: 26, city: 'Dhaka', active: true } // document 3
]);
print('Inserted count:', many.insertedCount); // insert হওয়া মোট সংখ্যা
