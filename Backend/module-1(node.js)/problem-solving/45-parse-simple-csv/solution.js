// Problem 45: Parse simple CSV
// Explanation: Read simple comma-separated values without quoted-field support.
// Tip: Try the challenge BEFORE looking at this answer.
// Educational parser: no support for quoted commas or escaped quotes.
const csv = 'name,score\nA,10\nB,20';
const [header, ...rows] = csv.trim().split('\n').map(line => line.split(','));
console.log(rows.map(row => Object.fromEntries(header.map((key, i) => [key, row[i]]))));
