# Middleware

## সহজ ব্যাখ্যা

Middleware route-এর আগে request দেখে; next() দেন অথবা response শেষ করেন। Error middleware-এর 4 parameters। Order ভুল হলে JSON undefined বা 404 handler route আটকায়।

## Code reference

src/app.js; src/middleware/rate-limit.js

## Practice

AI endpoint-এ 6 valid requests দিয়ে quota পরীক্ষা করুন; শুধু নিজের local lab।

## Interview revision

Middleware concern (validation/security) আর controller concern (HTTP business response) আলাদা।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
