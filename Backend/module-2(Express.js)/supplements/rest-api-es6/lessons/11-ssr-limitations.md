# Disadvantages of SSR

## সহজ ব্যাখ্যা

Server rendering CPU ব্যবহার করে, cache miss ও slow DB initial response delay করতে পারে; user-specific data cache সাবধানে isolate করতে হয়। Interactive UI-এর জন্য JS এখনও প্রয়োজন হতে পারে।

## Code reference

src/app.js SSR route

## Practice

View Source-এ data rendered দেখুন এবং cache policy নিয়ে notes লিখুন।

## Interview revision

SSR scalability-তে cache, efficient queries, observability গুরুত্বপূর্ণ।

নিজে output ব্যাখ্যা করতে পারলে lesson complete mark করুন।
