// Problem 23: Deduplicate objects
// Explanation: Remove duplicate users by ID, retaining first.
// Tip: Try the challenge BEFORE looking at this answer.
function uniqueById(users) {
  const seen = new Set();
  return users.filter(u => {
    if (seen.has(u.id)) return false;
    seen.add(u.id);
    return true;
  });
}
console.log(uniqueById([{id: 1, name: 'A'}, {id: 2, name: 'B'}, {id: 1, name: 'Again'}]));
