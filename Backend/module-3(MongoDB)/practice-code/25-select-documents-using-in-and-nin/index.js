// Lesson 25: Select Documents using $in and $nin
// বাংলা: $in, $nin, multiple allowed values.
db.students.find({ city: { $in: ['Dhaka', 'Khulna'] } }); // যেকোনো একটি city match
 db.students.find({ department: { $nin: ['CSE', 'EEE'] } }); // এই department-গুলো বাদ
