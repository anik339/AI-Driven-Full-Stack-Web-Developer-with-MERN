# Problem 18 — Request Path Inspection

**Task:** Implement `GET /path?a=2` in `challenge.js`.

**Hint:** Use the correct Express request/response APIs.

**Test request:** `GET http://localhost:4518/path?a=2`

**Expected HTTP status:** `200`

**Expected body:**

```json
{
  "path": "/path",
  "query": "2"
}
```

**Practice steps (বাংলা):**
1. README পড়ে expected output আগে কাগজে লিখো।
2. `challenge.js`-এ TODO অংশ নিজে implement করো।
3. প্রয়োজন হলে `solution.js` comment দেখে শিখো।
4. `npm run express:problems:all` দিয়ে provided solutions verify করো।
5. একা solve করতে পারলে তবেই finished ধরো।
