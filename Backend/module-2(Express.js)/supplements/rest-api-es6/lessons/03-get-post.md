# When to use GET and POST

## সহজ ব্যাখ্যা

GET শুধু read, safe ও idempotent হওয়া উচিত। POST নতুন resource বা processing request; repeated POST duplicate তৈরি করতে পারে। PATCH partial update, DELETE remove; PUT full replacement সাধারণ semantics।

## Code reference

API-EXAMPLES.http; productRoutes

## Practice

POST দিয়ে product বানিয়ে GET দিয়ে পড়ুন; 201 ও Location header দেখুন।

## Interview revision

Search/filter GET query; create POST body। password URL query-তে নয়।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
