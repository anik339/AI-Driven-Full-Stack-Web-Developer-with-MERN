// Problem 30: Age calculation
// Explanation: Calculate age on a supplied reference day.
// Tip: Try the challenge BEFORE looking at this answer.
function ageAt(birth, now) {
  const b = new Date(birth), n = new Date(now);
  let years = n.getUTCFullYear() - b.getUTCFullYear();
  if (n.getUTCMonth() < b.getUTCMonth() ||( n.getUTCMonth() === b.getUTCMonth() && n.getUTCDate() < b.getUTCDate())) years--;
  return years;
}
console.log(ageAt('2000-12-10', '2026-12-04'));
