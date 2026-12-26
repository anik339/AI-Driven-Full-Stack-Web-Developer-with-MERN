// Lesson 34: Aggregation Expression Operators
// বাংলা: Arithmetic, string, date, comparison, boolean, conditional operators.
db.orders.aggregate([ // expression operator demo
  { $project: { // computed output
      totalWithTax: { $multiply: ['$total', 1.05] }, // arithmetic operator
      customerUpper: { $toUpper: '$customerName' }, // string operator
      orderYear: { $year: '$createdAt' }, // date operator
      isLarge: { $gte: ['$total', 5000] }, // comparison operator
      isPaid: { $eq: ['$status', 'paid'] }, // boolean condition
      label: { $cond: [{ $gte: ['$total', 5000] }, 'Large', 'Regular'] } // conditional operator
    } }
]);
