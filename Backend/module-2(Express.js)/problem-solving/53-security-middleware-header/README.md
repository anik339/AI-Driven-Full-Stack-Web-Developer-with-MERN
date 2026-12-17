# Problem 53 — Security Middleware Header

**Task:** Implement the expected behavior in `challenge.js`.

**Hint:** Register Helmet before the route. Check the `X-Content-Type-Options` response header.

**Request:** `GET http://localhost:4553/secure`
**Input:** No request body.
**Expected HTTP status:** `200`

**Expected response:**

```json
{
  "secure": true
}
```

## Practice routine

1. Read the task and predict the response before coding.
2. Implement the TODO in `challenge.js`; do not edit `solution.js`.
3. Run the provided solution check from `Backend/`: `npm run express:problems:all`.
4. Compare your code with `solution.js` only after attempting the task yourself.
5. Explain why the chosen middleware/route/status code is correct.

> The automated runner verifies the provided `solution.js` files. It does not mark your `challenge.js` as completed.
