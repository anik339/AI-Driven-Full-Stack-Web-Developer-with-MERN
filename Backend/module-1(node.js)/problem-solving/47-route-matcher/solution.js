// Problem 47: Route matcher
// Explanation: Match HTTP verb and pathname from a route table.
// Tip: Try the challenge BEFORE looking at this answer.
const routes = [{method: 'GET', path: '/users', name: 'listUsers'}, {method: 'POST', path: '/users', name: 'createUser'}];
function match(method, path) {
  return routes.find(route => route.method === method && route.path === path)?.name || 'notFound';
}
console.log(match('GET', '/users'));
