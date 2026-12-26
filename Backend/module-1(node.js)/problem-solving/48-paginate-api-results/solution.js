// Problem 48: Paginate API results
// Explanation: Return a page of array items with metadata.
// Tip: Try the challenge BEFORE looking at this answer.
function paginate(items, page, size) {
  page = Math.max(1, Math.trunc(page));
  size = Math.max(1, Math.trunc(size));
  return {page, size, total: items.length, items: items.slice((page - 1 )* size, page * size)};
}
console.log(paginate([1, 2, 3, 4, 5, 6, 7], 2, 3));
