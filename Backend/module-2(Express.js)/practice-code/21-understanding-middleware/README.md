# Lesson 21 — Understanding Middleware in Express.js

**বাংলায় ধারণা:** Middleware হলো এমন function, যেটি client-এর request আসার পর route-এর response পাঠানোর আগে চলে। এটি request পড়তে বা পরিবর্তন করতে পারে, response header যোগ করতে পারে, validation করতে পারে, অথবা `next()` দিয়ে পরের ধাপে যেতে পারে।

## চালানোর নিয়ম

`Backend/` folder থেকে:

```powershell
npm install
npm run express:lesson:21
```

Browser/Postman: `http://localhost:4321/`। বন্ধ করতে `Ctrl + C` চাপো।

## Request flow

```text
Client Request
     ↓
requestDetails (app.use)
     ↓
Route matching
     ├── GET /          → response
     ├── GET /private   → requireDemoKey → response / 401
     └── GET /stop-here → response ends
```

## কোড কী করছে

1. `express()` একটি Express application তৈরি করে।
2. `requestDetails(req, res, next)` সব request-এর জন্য চলে, কারণ এটি `app.use()` দিয়ে route-এর আগে register করা হয়েছে।
3. `req.receivedAt` request object-এ অতিরিক্ত তথ্য রাখে; পরের handler সেটি পড়তে পারে।
4. `res.setHeader()` response-এর সঙ্গে custom header পাঠায়।
5. `next()` না ডাকলে request পরের handler-এ যাবে না।
6. `requireDemoKey` কেবল `/private` route-এ চলে। ভুল header হলে `401 Unauthorized` পাঠিয়ে function থেমে যায়।
7. `require.main === module` থাকার কারণে file-টি সরাসরি run করলে server চালু হয়, কিন্তু test থেকে `require()` করলে নিজে নিজে port দখল করে না।

## নিজে পরীক্ষা করো

- `GET /` — public route এবং middleware-added timestamp দেখো।
- `GET /private` — header ছাড়া `401` পাওয়ার কথা।
- `GET /private` with `x-demo-key: learn-express` — `200` পাওয়ার কথা।
- Response headers-এ `X-Learning-Lab` দেখো।

## মনে রাখবে

- Middleware-এর registration order গুরুত্বপূর্ণ।
- `next()` পরের middleware-এ পাঠায়; `return res...` response শেষ করে।
- Error middleware-এর signature আলাদা: `(err, req, res, next)`।
- Demo key authentication system নয়; real project-এ secure authentication ও authorization দরকার।
