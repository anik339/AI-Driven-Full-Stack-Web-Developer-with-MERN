# URI Naming Best Practices

## সহজ ব্যাখ্যা

Resource noun, lowercase plural, predictable path; verb method-এ। /api/products/:id ব্যবহার করুন, /getAllProducts নয়। Query filter/pagination; nested URI only for real ownership।

## Code reference

src/routes/products.js

## Practice

GET /api/products?category=Tech filter নিজে implement করুন।

## Interview revision

Consistent URI, status code and error shape client integration সহজ করে।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
