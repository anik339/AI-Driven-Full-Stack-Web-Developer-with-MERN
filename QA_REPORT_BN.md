# Repository QA Report — বাংলা

**পরীক্ষিত archive:** `AI-Driven-Full-Stack-Web-Developer-with-MERN-main (14).zip`
**তারিখ:** ১৬ ডিসেম্বর ২০২৬
**পরীক্ষার পরিবেশ:** Node.js v22.16.0, npm 10.9.2

## Repository-তে প্রস্তুত উপকরণ

| অংশ | প্রস্তুত উপকরণ |
|---|---:|
| Frontend learning modules | 9 |
| Frontend problem-solving | 9 × 50 = 450 |
| Node.js | 18 lessons, 50 challenges, 5 projects |
| Express.js | 30 lessons, 60 challenges, 6 projects |
| Frontend portfolio/demo projects | 5টি standalone + 1টি API-connected client |
| Course assignments | 10+ |
| **মোট প্রস্তুত exercise** | **560** |

এই সংখ্যা repository-তে থাকা প্রস্তুত exercise বোঝায়; সবগুলো learner নিজে independently solve করেছে—এমন দাবি নয়।

## এই update-এ যা যোগ হয়েছে

- Screenshot-এ দেওয়া নতুন ক্লাস অনুযায়ী Express lesson 21–30।
- Express challenge 51–60: starter file, reference solution ও request example-সহ।
- Project 06 — Course Library REST API: routes, controllers, services, repository, Multer upload, third-party middleware, signed demo cookie, dotenv, 404 ও automated test।
- Matching Vanilla JavaScript frontend client।
- বাংলা Start Here, Frontend Code Tour, Backend Code Tour এবং GitHub Push Guide।
- Root README, landing page, learning tracker ও practice index update।
- macOS archive metadata এবং generated upload file working tree থেকে বাদ।

## এই পরিবেশে চালানো পরীক্ষার ফলাফল

| পরীক্ষা | ফলাফল |
|---|---|
| `npm run verify` | PASS — 18টি Node.js lesson, 50টি challenge ও 5টি project পাওয়া গেছে; syntax check সফল |
| `npm run express:verify` | PASS — 30টি Express lesson, 60টি challenge, 6টি project এবং 196টি JavaScript file-এর syntax check সফল |
| পুরো repository JavaScript syntax check | PASS — 689টি `.js` file-ই `node --check`-এ সফল |
| Markdown relative link | PASS — 148টি local link পরীক্ষা; missing নেই |
| HTML local reference | PASS — 2,931টি relative local reference পরীক্ষা; missing নেই |
| `npm run problems:all` | PASS — Node.js-এর 50/50 reference solution |
| `npm run express:problems:all` | চালানো যায়নি — Express dependency install হয়নি |
| `npm run express:test` | চালানো যায়নি — Express dependency install হয়নি |

এই environment-এ `npm install --no-audit --no-fund` চালানোর চেষ্টা করা হয়েছিল, কিন্তু command timeout হয়েছে। তাই Express challenge runner এবং HTTP integration test-কে PASS বলা হচ্ছে না। তোমার কম্পিউটারে সফলভাবে `npm install` করার পর বাকি দুটি command চালাতে হবে।

## তোমার কম্পিউটারে বাকি পরীক্ষা

`Backend/` folder থেকে চালাও:

```powershell
npm install
npm run express:problems:all
npm run express:test
```

এরপর frontend project browser-এ খুলে mobile, tablet ও desktop screen-এ layout পরীক্ষা করো। API-connected client চালাতে Course Library API চালু থাকতে হবে এবং `.env`-এর `CLIENT_ORIGIN`-এ Live Server-এর exact origin দিতে হবে।

## সীমাবদ্ধতা

- React, MongoDB, Mongoose, production authentication/authorization, deployment ও monitoring এখনো পরবর্তী learning stage। এই repository-কে completed production MERN application বলা হচ্ছে না।
- Course Library API-র data in-memory; server restart করলে data reset হবে।
- Cookie route signed-cookie শেখানোর demo; real authentication নয়।
- Multer-এর file filter learning-level basic check; production-grade file security নয়।
- এই environment-এ browser visual QA এবং GitHub Pages deployment পরীক্ষা করা হয়নি।
