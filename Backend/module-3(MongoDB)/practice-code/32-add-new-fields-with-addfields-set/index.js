// Lesson 32: Add New Fields with $addFields / $set
// বাংলা: computed field, arithmetic expression, field overwrite.
db.products.aggregate([ // নতুন computed field যোগ
  { $addFields: { // output-এ নতুন field
      stockValue: { $multiply: ['$price', '$stock'] }, // price × stock
      isAvailable: { $gt: ['$stock', 0] } // stock থাকলে true
    } },
  { $project: { name: 1, price: 1, stock: 1, stockValue: 1, isAvailable: 1 } } // result format
]);
