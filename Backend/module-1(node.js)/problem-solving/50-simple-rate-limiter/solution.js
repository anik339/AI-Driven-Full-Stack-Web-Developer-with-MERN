// Problem 50: Simple rate limiter
// Explanation: Allow at most N actions in a moving time window.
// Tip: Try the challenge BEFORE looking at this answer.
function createLimiter(limit, windowMs) {
  let events = [];
  return now => {
    events = events.filter(t => now - t < windowMs);
    if (events.length >= limit) return false;
    events.push(now);
    return true;
  };
}
const allow = createLimiter(2, 1000);
console.log(allow(0), allow(100), allow(200), allow(1200));
