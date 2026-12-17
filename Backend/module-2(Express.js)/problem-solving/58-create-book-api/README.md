# Problem 58 — Create Book API

**Task:** Implement the expected behavior in `challenge.js`.

**Hint:** Parse JSON, validate `title`, create a record and return HTTP 201.

**Request:** `POST http://localhost:4558/api/books`
**Input:** JSON body: `{"title": "Express Basics"}`.
**Expected HTTP status:** `201`

**Expected response:**

```json
{
  "id": 3,
  "title": "Express Basics"
}
```

## Practice routine

1. Read the task and predict the response before coding.
2. Implement the TODO in `challenge.js`; do not edit `solution.js`.
3. Run the provided solution check from `Backend/`: `npm run express:problems:all`.
4. Compare your code with `solution.js` only after attempting the task yourself.
5. Explain why the chosen middleware/route/status code is correct.

> The automated runner verifies the provided `solution.js` files. It does not mark your `challenge.js` as completed.
