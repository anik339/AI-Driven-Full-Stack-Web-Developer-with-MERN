# JavaScript Module 06 — Study Guide (বাংলা)

এই guide-এর উদ্দেশ্য syntax মুখস্থ করানো নয়; code-এর flow বোঝানো। প্রতিটি topic-এ একই প্রশ্ন করবে: **কী data আসছে, কোন rule/operation চলছে, এবং ফল কোথায় যাচ্ছে?**

## ১. JavaScript কীভাবে চলে

HTML page-এর structure তৈরি করে, CSS presentation নিয়ন্ত্রণ করে, আর JavaScript behaviour যোগ করে। Browser HTML parse করে DOM তৈরি করে; JavaScript DOM API দিয়ে element পড়তে/পরিবর্তন করতে পারে এবং event-এর প্রতিক্রিয়া দিতে পারে। এই Module-এর lesson page-গুলোতে `assets/js/helpers.js`-এর `showSection()`, `showResult()` ও `showNote()` helper output সাজিয়ে দেখায়। এগুলো শেখার সহায়ক; JavaScript language-এর built-in function নয়।

## ২. Variable, type ও reference (Lessons 04–06)

- `const`: binding পুনরায় assign করা যায় না; object/array-এর ভিতরের data তবু mutate করা যায়।
- `let`: block-scoped এবং reassignment করা যায়।
- `var`: function-scoped/পুরোনো আচরণ আছে; নতুন code-এ সাধারণত এড়িয়ে চলো।
- Primitive value (যেমন string, number, boolean) value হিসেবে copy হয়। Object/array variable object-এর reference ধরে রাখে।
- `{ ...object }` ও `[...array]` shallow copy; nested object reference একই থাকতে পারে।

**নিজেকে জিজ্ঞেস করো:** `const profile = { name: "Anik" }`-এর পরে `profile.name = "Rafi"` কেন সম্ভব, কিন্তু `profile = {}` কেন সম্ভব নয়?

## ৩. Operator ও condition (Lessons 07–09)

Operator value calculate বা compare করে। `===` type ও value দুটোই compare করে; `==` comparison-এর আগে type coercion করতে পারে। `&&` দুই condition সত্য হলে truthy result দেয়, `||` প্রথম truthy value-তে থামে, `!` truthiness উল্টায়। `??` শুধু `null`/`undefined` হলে fallback দেয়; `||` সব falsy value (যেমন `0`, `""`, `false`) হলে fallback দেয়।

`if/else` range বা complex condition-এর জন্য ভালো; `switch` নির্দিষ্ট value-র একাধিক case-এর জন্য পরিষ্কার। Ternary operator ছোট expression-এর জন্য—nested ternary দিয়ে code জটিল করবে না।

## ৪. Loop ও iteration (Lessons 10–13, 19–20)

- `for`: counter ও iteration সংখ্যা জানা থাকলে সুবিধাজনক।
- `while`: condition সত্য থাকা পর্যন্ত চলে; condition update না করলে infinite loop হতে পারে।
- `do...while`: body অন্তত একবার চলে।
- `break`: loop বন্ধ করে; `continue`: বর্তমান iteration বাদ দিয়ে পরেরটিতে যায়।
- `for...in`: object-এর enumerable property key iterate করে।
- `for...of`: iterable-এর value iterate করে—যেমন Array, String, Set, Map।

Array-এর জন্য সাধারণত `for...of`, `forEach`, `map`, `filter` ইত্যাদি বেশি উপযোগী।

## ৫. Function ও scope (Lessons 14–16)

Function reusable কাজের unit। Parameter হলো function definition-এর input placeholder; argument হলো call করার সময় পাঠানো actual value। `return` function থেকে value ফেরত দেয় এবং ওই function-এর execution শেষ করে। `console.log()` output দেখায়, কিন্তু নিজে থেকে function-এর return value তৈরি করে না।

Code পড়ার সময় function কোথায় define হয়েছে এবং কোথায় call হয়েছে—দুটো আলাদা করে খুঁজবে। Function define করলেই body সবসময় execute হয় না।

## ৬. Object, Array ও collection (Lessons 17–18, 21–23, 31–32)

Object named key-value data রাখে; Array ordered list রাখে এবং index `0` থেকে শুরু হয়। Array method-এর পার্থক্য মনে রাখো:

- `map()` প্রতিটি item transform করে নতুন array দেয়।
- `filter()` condition pass করা item নিয়ে নতুন array দেয়।
- `find()` প্রথম matching item দেয়; না পেলে `undefined`।
- `some()` অন্তত একটি item pass করলে `true`; `every()` সব item pass করলে `true`।
- `reduce()` item-গুলোকে একটি accumulated result-এ পরিণত করে।
- `sort()` original array mutate করে; number sort করতে comparator ব্যবহার করো, যেমন `(a, b) => a - b`।

`Object.hasOwn(obj, key)` দেখে property সরাসরি object-এ আছে কি না; prototype থেকে inherited property হলে false। `Set` unique value রাখে। `Map` key-value pair রাখে এবং key যেকোনো type হতে পারে।

## ৭. String, Date, Math ও Number (Lessons 24–28)

String immutable—method সাধারণত নতুন string ফেরত দেয়, original string বদলায় না। Date object দিয়ে date/time তৈরি ও অংশ পড়া যায়; month index `0` থেকে শুরু হয় (`0 = January`)। `Math.random()` 0 inclusive কিন্তু 1 exclusive range-এর pseudo-random number দেয়। Number conversion-এ `Number("abc")` হলে `NaN` হয়; `Number.isNaN()` দিয়ে তা যাচাই করা যায়। User input সাধারণত string হিসেবে আসে—calculation-এর আগে validate ও convert করো।

## ৮. Generator ও recursion (Lessons 29–30)

Generator function `function*` দিয়ে লেখা হয়। Call করলে iterator পাওয়া যায়; `.next()` চালালে execution পরের `yield` পর্যন্ত চলে এবং `{ value, done }` object দেয়। এটি একসঙ্গে সব value না বানিয়ে ধাপে ধাপে দিতে পারে।

Recursive function নিজেকে call করে। প্রতিটি recursion-এ দুইটি জিনিস চাই: (1) base case—কখন থামবে, (2) recursive case—কীভাবে problem ছোট হবে। Base case না থাকলে call stack overflow হতে পারে। বড় input-এর জন্য iterative approach বা recursion depth বিবেচনা করো।

## ৯. Lesson page-এর helper functions

`assets/js/helpers.js`:

- `formatLessonValue(value)`: object, array, Map, Set, Date ইত্যাদিকে display-friendly text-এ রূপান্তর করে।
- `showSection(title)`: output area-তে section heading যোগ করে।
- `showResult(label, value)`: Console-এ value log করে এবং page-এ একটি result row যোগ করে।
- `showNote(message)`: lesson-এর শেষের reminder দেখায়।

Lesson-এর `script.js`-এ helper call দেখলে বুঝবে সেটি output presentation-এর জন্য; concept-এর মূল operation আলাদা করে বোঝার চেষ্টা করবে।

## ১০. Project পড়ার নিয়ম

প্রতিটি project-এ এই order অনুসরণ করো:

1. README: project-এর goal, feature ও run instruction।
2. HTML: কোন input, button, section ও output element আছে।
3. CSS: layout ও responsive presentation।
4. JavaScript: DOM selection → event listener → input validation → state/data update → render → persistence/API।
5. Browser DevTools: Console error, Network request, Application/Storage inspect করো।

একটি feature trace করার সময় event listener থেকে শুরু করে যে function call হয়, তারপর data update এবং DOM render পর্যন্ত অনুসরণ করো।

## ১১. Common debugging checklist

- `Uncaught TypeError`: variable/element `null` বা unexpected type কি না দেখো।
- `ReferenceError`: variable declare হয়েছে কি না, spelling ও scope ঠিক কি না দেখো।
- `SyntaxError`: bracket, quote, comma ও template literal মিলিয়ে দেখো।
- DOM element `null`: script HTML element-এর আগে চলছে কি না; `defer` বা script placement পরীক্ষা করো।
- Output ভুল: input-এর actual type `typeof` দিয়ে দেখো; string-to-number conversion যাচাই করো।
- Loop থামছে না: loop condition এবং counter update পরীক্ষা করো।
- API response ভুল: Network tab, status code, response body ও `response.ok` পরীক্ষা করো।

## ১২. Revision questions

1. `let`, `const` ও `var`-এর scope এবং reassignment-এর পার্থক্য কী?
2. `null` ও `undefined` কখন ব্যবহার হয়? `typeof null` কী দেখায়?
3. `==` এবং `===` কেন এক নয়?
4. `map()` ও `forEach()`-এর return value-এর পার্থক্য কী?
5. `for...in` এবং `for...of` কখন ব্যবহার করবে?
6. Shallow copy-তে nested object কেন shared থাকে?
7. `find()` ও `filter()` কী return করে?
8. `??` ও `||`-এর পার্থক্য কী?
9. Generator-এর `yield` এবং iterator-এর `next()` কীভাবে কাজ করে?
10. Recursion-এ base case না থাকলে কী সমস্যা হয়?
11. `Object.hasOwn()` inherited property-এর ক্ষেত্রে কী return করে?
12. Set ও Map-এর ব্যবহার আলাদা কেন?

## ১৩. নিজের mastery যাচাই

কোনো lesson-কে নিজের শেখা হয়েছে বলবে তখনই, যখন তুমি (a) code না দেখে ছোট example লিখতে পারো, (b) একটি value/condition বদলে output predict করতে পারো, (c) একটি common error explain করতে পারো, এবং (d) concept-টি নিজের ভাষায় কাউকে বোঝাতে পারো। শুধু runner সফল হওয়া বা solution দেখে ফেলা independent mastery-এর প্রমাণ নয়।
