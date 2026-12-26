// Problem 25: Discount and tax
// Explanation: Apply discount before tax to a purchase.
// Tip: Try the challenge BEFORE looking at this answer.
function checkout(subtotal, discount, tax) {
  const discounted = subtotal *( 1 - discount / 100);
  return Number((discounted *( 1 + tax / 100)).toFixed(2));
}
console.log(checkout(1000, 10, 5));
