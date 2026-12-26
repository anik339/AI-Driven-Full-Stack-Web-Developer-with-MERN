// Challenge 13: Reference solution
// Task: Find products with stock less than 10.
printjson(db.products.find({ stock: { $lt: 10 } }).toArray());
