# Problem 43 — Numeric Id Validation

**Task:** Implement `GET /orders/abc` in `challenge.js`.

**Hint:** Use the correct Express request/response APIs.

**Test request:** `GET http://localhost:4543/orders/abc`

**Expected HTTP status:** `400`

**Expected body:**

```json
{
  "error": "Positive integer id required"
}
```

**Practice steps (বাংলা):**
1. README পড়ে expected output আগে কাগজে লিখো।
2. `challenge.js`-এ TODO অংশ নিজে implement করো।
3. প্রয়োজন হলে `solution.js` comment দেখে শিখো।
4. `npm run express:problems:all` দিয়ে provided solutions verify করো।
5. একা solve করতে পারলে তবেই finished ধরো।
