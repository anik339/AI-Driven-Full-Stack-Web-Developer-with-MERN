# Lesson 30 — Undefined Route / 404 Handling

**বাংলায় ধারণা:** Client এমন URL বা HTTP method request করতে পারে যেটি server-এ define করা নেই। সে ক্ষেত্রে server-এর উচিত `404 Not Found` response দেওয়া; অকারণে success response পাঠানো উচিত নয়।

## চালানো

```powershell
npm run express:lesson:30
```

## পরীক্ষা

- `GET http://localhost:4330/` — valid route, `200`।
- `GET http://localhost:4330/api/health` — valid route, `200`।
- `GET http://localhost:4330/api/unknown` — unknown route, `404` JSON।
- `POST http://localhost:4330/not-defined` — unknown method/path, `404` JSON।

## কেন `app.use()` শেষে?

Express middleware উপর থেকে নিচে চলে। 404 handler যদি valid route-এর আগে থাকে, তাহলে request route-এ পৌঁছানোর আগেই 404 পাবে। তাই সব valid route register করার পর fallback handler দিতে হয়।

## Express 5 note

Express 5-এ wildcard route pattern-এর syntax আগের major version থেকে পরিবর্তিত হয়েছে। সাধারণ API fallback-এর জন্য `app.use((req, res) => ...)` সহজ এবং method/path নির্বিশেষে কাজ করে।

## 404 বনাম 500

- `404`: requested route/resource পাওয়া যায়নি।
- `500`: server-এর ভেতরে unexpected error হয়েছে।
- একটি 404 handler এবং একটি error-handling middleware আলাদা দায়িত্ব পালন করে।
