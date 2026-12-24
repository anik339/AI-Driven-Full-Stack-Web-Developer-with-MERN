// Challenge 18: Reference solution
// Task: Add stockValue = price multiplied by stock.
db.products.aggregate([{ $addFields: { stockValue: { $multiply: ['$price', '$stock'] } } }]);
