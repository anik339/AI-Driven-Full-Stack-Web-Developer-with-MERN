// Problem 21: Group products by category
// Explanation: Group object arrays by a property.
// Tip: Try the challenge BEFORE looking at this answer.
function groupBy(items, key) {
  return items.reduce((acc, item) => {
    const k = item[key];
    (acc[k] ??= []).push(item);
    return acc;
  }, {});
}
console.log(groupBy([{name: 'Apple', type: 'food'}, {name: 'Book', type: 'book'}, {name: 'Rice', type: 'food'}], 'type'));
