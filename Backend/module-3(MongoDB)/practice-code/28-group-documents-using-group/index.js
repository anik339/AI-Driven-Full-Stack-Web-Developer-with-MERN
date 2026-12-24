// Lesson 28: Group Documents using $group
// বাংলা: group _id, accumulator, $sum: 1 দিয়ে count.
db.students.aggregate([ // grouping pipeline
  { $group: { _id: '$department', totalStudents: { $sum: 1 } } }, // department অনুযায়ী count
  { $sort: { totalStudents: -1 } } // বেশি student আগে
]);
