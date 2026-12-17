# Lesson 29 — Create an Express REST API (Part 3)

এই ধাপে API-তে request size limit, centralized error handling এবং JSON 404 response যোগ করা হয়েছে।

## চালানো

```powershell
npm run express:lesson:29
```

Base URL: `http://localhost:4329`

## Middleware order

1. `express.json({ limit: '32kb' })` — JSON parse করে এবং body size সীমিত রাখে।
2. API routes — পরিচিত endpoint handle করে।
3. 404 middleware — কোনো route match না হলে response দেয়।
4. Error middleware — `next(error)` দিয়ে পাঠানো error handle করে।

## Error middleware কেন চারটি parameter নেয়?

Express error handler-এর signature হলো `(err, req, res, next)`। এখানে `_req` ও `_next` underscore দিয়ে বোঝানো হয়েছে যে এই example-এ সেগুলো ব্যবহার হচ্ছে না। চারটি parameter বাদ দিলে Express এটিকে সাধারণ middleware হিসেবে ধরতে পারে।

## পরীক্ষা

- `GET /api/books` — `200` এবং data array।
- `POST /api/books` with valid JSON — `201`।
- `POST /api/books` with empty body — `400`।
- `GET /not-a-real-route` — `404` JSON।

## Production note

Production error response-এ stack trace বা internal path প্রকাশ করবে না। Server-side logging-এ বিস্তারিত error রাখবে, client-কে নিরাপদ ও সংক্ষিপ্ত message দেবে।
