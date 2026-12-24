// Challenge 17: Reference solution
// Task: Join orders with products using productSku and sku.
db.orders.aggregate([{ $lookup: { from: 'products', localField: 'productSku', foreignField: 'sku', as: 'product' } }]);
