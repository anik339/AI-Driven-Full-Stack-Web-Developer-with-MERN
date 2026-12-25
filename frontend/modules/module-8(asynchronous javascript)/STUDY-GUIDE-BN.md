# Module 08 — বাংলা Study Guide
## Advanced & Asynchronous JavaScript

এই মডিউলে ২৪টি Practice Lesson এবং ৫টি Hands-on Project রয়েছে।

## ২৪টি Lesson-এর বিষয়বস্তু

1. **Scope and Lexical Environment** — Global, function ও block scope; lexical lookup; shadowing; Temporal Dead Zone।
2. **Closures** — Outer function শেষ হওয়ার পরও inner function কীভাবে outer variable মনে রাখে; private state ও counter।
3. **OOP: Classes and Objects** — Class, object, constructor, `this`, inheritance, `super`, overriding ও private field।
4. **Arrow vs Regular Functions** — `this`, `arguments`, syntax এবং constructor হিসেবে ব্যবহার।
5. **Hoisting** — `var`, `let`, `const`, function declaration এবং Temporal Dead Zone।
6. **Promises and async/await** — Pending, fulfilled, rejected; chaining; `await`; `Promise.all()`।
7. **Error Handling** — `throw`, `try`, `catch`, `finally` এবং meaningful error message।
8. **ES Modules** — Named/default `export` ও `import`; module scope; Live Server।
9. **Destructuring** — Array/object থেকে value, alias, default ও nested destructuring।
10. **Spread and Rest** — Array/object copy ও merge; function arguments; rest parameter।
11. **Fetch API** — Request, response, JSON, `response.ok`, HTTP error ও network error।
12. **Web Storage** — `localStorage`, `sessionStorage`, JSON parse/stringify; sensitive data সংরক্ষণ নয়।
13. **IIFE** — Immediately Invoked Function Expression এবং private scope।
14. **Array reduce()** — Array-কে একটি accumulated result-এ রূপান্তর।
15. **Array map()** — প্রতিটি item transform করে নতুন array তৈরি।
16. **Optional Chaining** — `?.` দিয়ে null/undefined-safe property access।
17. **Nullish Coalescing** — `??` এবং `||`-এর পার্থক্য।
18. **Truthy and Falsy** — Boolean context-এ value কীভাবে evaluate হয়।
19. **Event Loop** — Call stack, synchronous code, microtask ও macrotask।
20. **Strict Mode** — `"use strict"` এবং stricter error checking।
21. **Execution Context and Call Stack** — Global/function execution context এবং nested function call।
22. **setInterval and clearInterval** — Repeated timer শুরু, থামানো এবং timer cleanup।
23. **Callback Functions** — Function-কে argument হিসেবে পাঠানো এবং callback execution।
24. **OOP Four Pillars** — Encapsulation, abstraction, inheritance ও polymorphism।

## ৫টি Project

1. **Async User Directory** — API থেকে user load, search এবং loading/error state।
2. **GitHub Profile Explorer** — GitHub username দিয়ে profile খোঁজা; invalid user ও API error handling।
3. **Async Product Explorer** — Product API search, response parsing এবং dynamic rendering।
4. **Promise Task Dashboard** — `Promise.allSettled()` ও `Promise.race()`-এর ব্যবহার।
5. **Personal Finance Tracker** — Form validation, transaction list, totals এবং localStorage persistence।

## প্রতিটি Lesson শেখার নিয়ম

1. প্রথমে সংশ্লিষ্ট folder-এর `README.md` পড়বে।
2. `index.html` Live Server দিয়ে চালাবে।
3. `script.js`-এর প্রতিটি comment ও statement বুঝবে।
4. Button/form ব্যবহার করে example চালাবে।
5. DevTools Console এবং প্রয়োজন হলে Network tab দেখবে।
6. README-এর practice task নিজে করবে।
7. নিজের ভাষায় concept-টি ব্যাখ্যা করবে।

## গুরুত্বপূর্ণ সতর্কতা

- ES Module-এর lesson `file://` দিয়ে নয়, Live Server দিয়ে চালাবে।
- Fetch/API project চালাতে Internet লাগবে; public API সাময়িকভাবে unavailable হতে পারে।
- Fetch-এ `response.ok` পরীক্ষা করবে; HTTP 404/500 সাধারণত Promise reject করে না।
- `localStorage` বা `sessionStorage`-এ password, token বা sensitive data রাখবে না।
- Finance Tracker একটি local learning project; এটি banking application নয়।

## Completion Checklist

- [ ] ২৪টি lesson চালিয়ে দেখেছি।
- [ ] Promise, async/await ও Fetch ব্যাখ্যা করতে পারি।
- [ ] `Promise.all`, `allSettled`, `race`-এর পার্থক্য বুঝি।
- [ ] Event Loop-এর output order ব্যাখ্যা করতে পারি।
- [ ] পাঁচটি project চালিয়ে দেখেছি।
- [ ] প্রতিটি project-এ অন্তত একটি ছোট পরিবর্তন নিজে করেছি।
