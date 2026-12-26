// Challenge 20: Reference solution
// Task: Return first 3 products and category counts in one facet.
printjson(db.products.aggregate([{ $facet: { firstThree: [{ $sort: { price: 1 } }, { $limit: 3 }], categoryCounts: [{ $group: { _id: '$category', count: { $sum: 1 } } }] } }]).toArray());
