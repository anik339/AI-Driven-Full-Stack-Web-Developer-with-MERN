# Problem 38 — Fallback 404 Middleware

**Task:** Implement `GET /not-a-route` in `challenge.js`.

**Hint:** Use the correct Express request/response APIs.

**Test request:** `GET http://localhost:4538/not-a-route`

**Expected HTTP status:** `404`

**Expected body:**

```json
{
  "error": "Unknown endpoint"
}
```

**Practice steps (বাংলা):**
1. README পড়ে expected output আগে কাগজে লিখো।
2. `challenge.js`-এ TODO অংশ নিজে implement করো।
3. প্রয়োজন হলে `solution.js` comment দেখে শিখো।
4. `npm run express:problems:all` দিয়ে provided solutions verify করো।
5. একা solve করতে পারলে তবেই finished ধরো।
