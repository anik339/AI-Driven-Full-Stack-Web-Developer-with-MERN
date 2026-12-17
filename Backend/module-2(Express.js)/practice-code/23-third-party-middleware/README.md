# Lesson 23 — Third-party Middleware Functions

**বাংলায় ধারণা:** Express-এর built-in middleware ছাড়াও npm package থেকে middleware ব্যবহার করা যায়। প্রতিটি package একটি নির্দিষ্ট কাজ করে; তাই অপ্রয়োজনীয় package যোগ করা উচিত নয়।

## ব্যবহৃত package

| Package | কাজ |
|---|---|
| `helmet` | Security-related HTTP response headers যোগ করে |
| `morgan` | Request log terminal-এ দেখায় |
| `cors` | নির্দিষ্ট frontend origin থেকে browser request অনুমোদন করে |
| `express.json()` | JSON request body parse করে; এটি Express-এর built-in middleware |

## চালানো ও পরীক্ষা

```powershell
npm run express:lesson:23
```

- `GET http://localhost:4323/api/status`
- `POST http://localhost:4323/api/echo` with JSON body: `{"topic":"middleware"}`
- Response headers-এ Helmet-এর headers দেখো। Terminal-এ Morgan-এর log দেখো।

## Middleware order কেন জরুরি?

Request যেসব middleware-এ পৌঁছায় সেগুলো registration order অনুযায়ী চলে। উদাহরণ: route-এর আগে `express.json()` না থাকলে `req.body` প্রত্যাশামতো parse নাও হতে পারে। CORS middleware route response-এর আগেই চলা দরকার, যাতে browser response-এ CORS headers পায়।

## CORS মনে রাখবে

- CORS browser-এর cross-origin access policy; এটি authentication নয়।
- Credential/cookie ব্যবহার করলে `origin: '*'` ব্যবহার করা যাবে না; exact origin এবং `credentials: true` configure করতে হয়।
- Production-এ allowed origin environment variable থেকে নাও এবং প্রয়োজনের বাইরে origin allow করো না।
