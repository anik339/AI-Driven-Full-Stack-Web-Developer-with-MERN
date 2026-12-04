# Problem 48 — Nested Comments

**Task:** Implement `POST /posts/3/comments` in `challenge.js`.

**Hint:** Use the correct Express request/response APIs.

**Test request:** `POST http://localhost:4548/posts/3/comments`

**Expected HTTP status:** `201`

**Expected body:**

```json
{
  "postId": 3,
  "comment": "Nice!"
}
```

**Practice steps (বাংলা):**
1. README পড়ে expected output আগে কাগজে লিখো।
2. `challenge.js`-এ TODO অংশ নিজে implement করো।
3. প্রয়োজন হলে `solution.js` comment দেখে শিখো।
4. `npm run express:problems:all` দিয়ে provided solutions verify করো।
5. একা solve করতে পারলে তবেই finished ধরো।
