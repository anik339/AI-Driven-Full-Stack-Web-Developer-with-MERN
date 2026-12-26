// Problem 24: Shopping cart total
// Explanation: Sum price × quantity across cart items.
// Tip: Try the challenge BEFORE looking at this answer.
function cartTotal(items) {
  return items.reduce((total, item) => total + item.price * item.qty, 0);
}
console.log('Total:', cartTotal([{price: 50, qty: 2}, {price: 30, qty: 1}]));
