// Problem 29: Days between dates
// Explanation: Compute calendar-day difference using UTC dates.
// Tip: Try the challenge BEFORE looking at this answer.
function dayDiff(a, b) {
  const d1 = new Date(a + 'T00:00:00Z'), d2 = new Date(b + 'T00:00:00Z');
  return Math.round((d2 - d1 )/ 86400000);
}
console.log(dayDiff('2026-12-01', '2026-12-04'));
