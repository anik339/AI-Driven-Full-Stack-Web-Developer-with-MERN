// Lesson 31: Use the $facet Operator
// বাংলা: এক pipeline-এ একাধিক sub-pipeline; pagination ও summary.
db.products.aggregate([ // একই input থেকে একাধিক analysis
  { $facet: { // independent sub-pipelines
      productsPage: [{ $sort: { price: 1 } }, { $limit: 5 }], // page data
      priceStats: [{ $group: { _id: null, average: { $avg: '$price' }, max: { $max: '$price' } } }], // summary
      categoryCounts: [{ $group: { _id: '$category', count: { $sum: 1 } } }] // category count
    } }
]);
