# Problem 52 — Route Middleware Access

**Task:** Implement the expected behavior in `challenge.js`.

**Hint:** Write route middleware that checks the `x-role` request header and returns 403 when it is missing or incorrect.

**Request:** `GET http://localhost:4552/library`<br>
**Input:** No request body.
**Expected HTTP status:** `200`

**Expected response:**

```json
{
  "access": "granted"
}
```

## Practice routine

1. Read the task and predict the response before coding.
2. Implement the TODO in `challenge.js`; do not edit `solution.js`.
3. Run the provided solution check from `Backend/`: `npm run express:problems:all`.
4. Compare your code with `solution.js` only after attempting the task yourself.
5. Explain why the chosen middleware/route/status code is correct.

> The automated runner verifies the provided `solution.js` files. It does not mark your `challenge.js` as completed.
