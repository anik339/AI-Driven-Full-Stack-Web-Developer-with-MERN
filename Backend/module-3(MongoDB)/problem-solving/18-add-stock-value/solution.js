// Challenge 18: Reference solution
// Task: Add stockValue = price multiplied by stock.
printjson(db.products.aggregate([{ $addFields: { stockValue: { $multiply: ['$price', '$stock'] } } }]).toArray());
