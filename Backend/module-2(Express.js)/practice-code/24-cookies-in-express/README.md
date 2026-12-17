# Lesson 24 — Setting and Reading Cookies in Express.js

**বাংলায় ধারণা:** Cookie হলো browser-এ রাখা ছোট key/value তথ্য, যা browser পরের request-এ server-কে পাঠাতে পারে। Express-এর `res.cookie()` cookie পাঠায়; `cookie-parser` request-এর Cookie header parse করে।

## চালানো

```powershell
npm run express:lesson:24
```

Postman-এ এই sequence চালাও:

1. `POST http://localhost:4324/cookies/set`
2. `GET http://localhost:4324/cookies/read`
3. `POST http://localhost:4324/cookies/clear`
4. আবার `GET /cookies/read`

Postman cookie jar-এ `learningPreference` cookie তৈরি হয়েছে কি না দেখো।

## Cookie options

- `httpOnly`: browser-side JavaScript থেকে cookie পড়া বন্ধ করে; XSS risk কমাতে সহায়তা করে, কিন্তু XSS পুরোপুরি সমাধান করে না।
- `secure`: HTTPS connection ছাড়া cookie পাঠানো হয় না।
- `sameSite`: cross-site request-এ cookie পাঠানোর নিয়ম নিয়ন্ত্রণ করে।
- `maxAge`: cookie কতক্ষণ থাকবে, milliseconds-এ।
- `signed`: cookie value পরিবর্তন করা হয়েছে কি না signature দিয়ে যাচাই করে; এটি encryption বা login authentication নয়।

## গুরুত্বপূর্ণ সতর্কতা

এই lesson-এর cookie শুধু learning demo। Real authentication-এ secure session design, CSRF protection, HTTPS, rotation, expiry এবং server-side session validation দরকার। Cookie-তে password বা sensitive personal data রাখবে না।
