// Challenge 12: Reference solution
// Task: Increase KB-101 product stock by 4.
printjson(db.products.updateOne({ sku: 'KB-101' }, { $inc: { stock: 4 } }));
