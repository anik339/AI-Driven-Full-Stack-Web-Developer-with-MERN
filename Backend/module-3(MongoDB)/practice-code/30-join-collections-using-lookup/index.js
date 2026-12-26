// Lesson 30: Join Collections using $lookup
// বাংলা: left outer join, localField, foreignField, as.
db.orders.aggregate([ // orders collection থেকে join
  { $lookup: { // products collection-এর সঙ্গে join
      from: 'products', // যে collection যুক্ত হবে
      localField: 'productSku', // orders-এর matching field
      foreignField: 'sku', // products-এর matching field
      as: 'productDetails' // joined array-এর নাম
    } },
  { $unwind: { path: '$productDetails', preserveNullAndEmptyArrays: true } } // array item আলাদা document
]);
