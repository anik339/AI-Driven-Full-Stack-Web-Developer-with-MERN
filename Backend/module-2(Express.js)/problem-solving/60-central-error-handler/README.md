# Problem 60 — Central Error Handler

**Task:** Implement the expected behavior in `challenge.js`.

**Hint:** Call `next(error)` and create a four-parameter error handler that hides internal details.

**Request:** `GET http://localhost:4560/fail`
**Input:** No request body.
**Expected HTTP status:** `500`

**Expected response:**

```json
{
  "error": "Internal server error."
}
```

## Practice routine

1. Read the task and predict the response before coding.
2. Implement the TODO in `challenge.js`; do not edit `solution.js`.
3. Run the provided solution check from `Backend/`: `npm run express:problems:all`.
4. Compare your code with `solution.js` only after attempting the task yourself.
5. Explain why the chosen middleware/route/status code is correct.

> The automated runner verifies the provided `solution.js` files. It does not mark your `challenge.js` as completed.
