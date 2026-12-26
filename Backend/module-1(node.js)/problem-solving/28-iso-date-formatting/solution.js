// Problem 28: ISO date formatting
// Explanation: Format date deterministically in UTC.
// Tip: Try the challenge BEFORE looking at this answer.
const date = new Date('2026-12-04T10:25:00Z');
console.log('Date:', date.toISOString().slice(0, 10));
