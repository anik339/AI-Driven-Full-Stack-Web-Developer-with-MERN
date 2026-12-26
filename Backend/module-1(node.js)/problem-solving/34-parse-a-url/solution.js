// Problem 34: Parse a URL
// Explanation: Use URL for host, pathname and query.
// Tip: Try the challenge BEFORE looking at this answer.
const url = new URL('https://example.com/search?q=node');
console.log({host: url.host, path: url.pathname, query: url.searchParams.get('q')});
