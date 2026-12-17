# Problem 56 — Environment Mode

**Task:** Implement the expected behavior in `challenge.js`.

**Hint:** Read `process.env.APP_MODE` and use `practice` as the fallback value.

**Request:** `GET http://localhost:4556/mode`
**Input:** No request body.
**Expected HTTP status:** `200`

**Expected response:**

```json
{
  "mode": "practice"
}
```

## Practice routine

1. Read the task and predict the response before coding.
2. Implement the TODO in `challenge.js`; do not edit `solution.js`.
3. Run the provided solution check from `Backend/`: `npm run express:problems:all`.
4. Compare your code with `solution.js` only after attempting the task yourself.
5. Explain why the chosen middleware/route/status code is correct.

> The automated runner verifies the provided `solution.js` files. It does not mark your `challenge.js` as completed.
