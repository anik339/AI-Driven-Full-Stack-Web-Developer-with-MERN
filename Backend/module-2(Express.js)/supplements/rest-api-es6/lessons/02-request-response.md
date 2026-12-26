# Request–Response Model

## সহজ ব্যাখ্যা

Request-এ method, path, headers, optional body থাকে। Response-এ status, headers ও body। HTTP request stateless; session প্রয়োজন হলে আলাদা mechanism।

## Code reference

src/routes/products.js → src/controllers/products.js → src/services/products.js

## Practice

GET /api/products এবং ভুল URL-এর status/JSON compare করুন।

## Interview revision

200 সফল, 404 resource/route নেই; request-response cycle explain করুন।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
