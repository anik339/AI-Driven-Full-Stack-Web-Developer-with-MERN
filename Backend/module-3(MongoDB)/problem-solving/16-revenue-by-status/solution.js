// Challenge 16: Reference solution
// Task: Calculate total, average and maximum order value by status.
printjson(db.orders.aggregate([{ $group: { _id: '$status', total: { $sum: '$total' }, average: { $avg: '$total' }, maximum: { $max: '$total' } } }]).toArray());
