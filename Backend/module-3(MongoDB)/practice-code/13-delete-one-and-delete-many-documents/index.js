// Lesson 13: Delete One and Delete Many Documents
// বাংলা: deleteOne, deleteMany, deletedCount এবং safe filter.
db.crud_demo.insertMany([ // disposable demo data তৈরি
  { name: 'Nadia', active: true }, // record to delete
  { name: 'Temporary', active: false } // record for deleteMany
]);
db.crud_demo.deleteOne({ name: 'Nadia' }); // filter match করা একটি document delete
print('Remaining demo records:', db.crud_demo.countDocuments({})); // কতটি আছে
// deleteMany({}) সব document মুছে দেয়—শুধু disposable practice collection-এ ব্যবহার করো।
db.crud_demo.deleteMany({ active: false }); // inactive records delete
