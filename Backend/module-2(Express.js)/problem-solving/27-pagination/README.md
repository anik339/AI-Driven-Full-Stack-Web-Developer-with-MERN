# Problem 27 — Pagination

**Task:** Implement `GET /books?page=2&limit=2` in `challenge.js`.

**Hint:** Use the correct Express request/response APIs.

**Test request:** `GET http://localhost:4527/books?page=2&limit=2`

**Expected HTTP status:** `200`

**Expected body:**

```json
{
  "page": 2,
  "items": [
    3,
    4
  ]
}
```

**Practice steps (বাংলা):**
1. README পড়ে expected output আগে কাগজে লিখো।
2. `challenge.js`-এ TODO অংশ নিজে implement করো।
3. প্রয়োজন হলে `solution.js` comment দেখে শিখো।
4. `npm run express:problems:all` দিয়ে provided solutions verify করো।
5. একা solve করতে পারলে তবেই finished ধরো।
