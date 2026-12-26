// Problem 35: Search parameters
// Explanation: Read repeated query params with getAll.
// Tip: Try the challenge BEFORE looking at this answer.
const params = new URLSearchParams('tag=js&tag=node&page=2');
console.log({tags: params.getAll('tag'), page: Number(params.get('page'))});
