// Lesson 29: Group by SUM, AVG, MAX and MIN
// বাংলা: $sum, $avg, $max, $min accumulator.
db.orders.aggregate([ // order data aggregate
  { $group: { // সব order এক group-এ
      _id: '$status', // status অনুযায়ী group
      totalRevenue: { $sum: '$total' }, // মোট revenue
      averageOrder: { $avg: '$total' }, // average order value
      highestOrder: { $max: '$total' }, // সর্বোচ্চ order
      lowestOrder: { $min: '$total' }, // সর্বনিম্ন order
      orderCount: { $sum: 1 } // order count
    } }
]);
