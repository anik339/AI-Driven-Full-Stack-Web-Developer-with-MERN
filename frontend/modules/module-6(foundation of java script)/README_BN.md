# JavaScript Foundation — Module 06

এই Module-এ JavaScript-এর ৩২টি lesson topic এবং ১০টি beginner-friendly project আছে। প্রতিটি lesson আলাদা folder-এ রাখা হয়েছে, যাতে একটি concept আলাদাভাবে চালানো, বোঝা ও পরিবর্তন করা যায়।

## Folder structure

```text
module-6 (foundation of java script)/
├── 01-javascript-overview/ ... 32-set-and-map-collections/
│   ├── index.html       # Lesson-এর browser page
│   └── script.js        # এই lesson-এর JavaScript example
├── Projects/
│   ├── 01-task-manager/ ... 10-job-application-tracker/
│   └── index.html       # ১০টি project-এর launcher
├── Resource/            # Class practice/reference snippets
├── assets/
│   ├── css/style.css    # Shared lesson styling
│   └── js/helpers.js    # showSection/showResult/showNote helpers
├── index.html           # ৩২টি lesson-এর dashboard
├── resources.html       # Resource links
├── course-manifest.json # Course/module metadata
├── README_BN.md         # এই setup guide
└── STUDY-GUIDE-BN.md    # Concept-wise explanation and revision guide
```

## VS Code-এ চালানোর নিয়ম

1. VS Code-এ এই `module-6 (foundation of java script)` folder open করো।
2. Root-এর `index.html` Live Server দিয়ে চালাও।
3. Dashboard থেকে একটি lesson বেছে নাও।
4. Lesson-এর `script.js` পড়ো, তারপর Browser Console (`Ctrl + Shift + J`) এবং page output মিলিয়ে দেখো।
5. একবারে একটি ছোট পরিবর্তন করো; output কীভাবে বদলায় তা ব্যাখ্যা করো।

কোনো npm package, bundler বা build command দরকার নেই। আধুনিক browser ব্যবহার করো।

## ১০টি JavaScript Project

`Projects/index.html` থেকে project launcher খোলো। প্রতিটি project-এ সাধারণত `index.html`, `script.js`, `styles.css` এবং `README.md` আছে। Project চালানোর আগে সংশ্লিষ্ট README পড়বে। API-নির্ভর project-এ internet/API availability লাগতে পারে।

## কীভাবে শিখবে — repeatable workflow

1. Topic-এর নাম ও লক্ষ্য পড়ো।
2. `script.js`-এ input/value কোথা থেকে এসেছে চিহ্নিত করো।
3. code top-to-bottom পড়ো; function থাকলে call কোথায় হয়েছে খুঁজে বের করো।
4. Browser Console ও page-এর output দেখো।
5. একটি value/condition/loop limit পরিবর্তন করে আবার চালাও।
6. code না দেখে নিজের ভাষায় বলো: **কী input → কী processing → কী output**।
7. শেষে একই concept দিয়ে নিজের একটি ছোট example লেখো।

## গুরুত্বপূর্ণ সতর্কতা

- `document.write()` পুরোনো output technique হিসেবে দেখানো হয়েছে; page load হওয়ার পর এটি document replace করতে পারে। বাস্তব project-এ DOM methods ব্যবহার করো।
- সাধারণ comparison-এ `===` ব্যবহার করো; `==`-এর type coercion আলাদা করে বুঝে রাখো।
- Array-এর item iterate করতে সাধারণত `for...of` বা array methods ব্যবহার করো; `for...in` মূলত object-এর enumerable keys-এর জন্য।
- `const` object/array-এর binding স্থির রাখে, কিন্তু তার ভিতরের property/item mutate করা যায়।
- Spread দিয়ে object/array copy করলে copy shallow হয়; nested object shared থাকতে পারে।
- `structuredClone()` deep clone করতে পারে, তবে supported data type ও browser compatibility মাথায় রাখবে।
- `Object.hasOwn()` আধুনিক পদ্ধতি; পুরোনো environment-এ compatibility দরকার হলে safe fallback ব্যবহার করো।
- Generator-এর `yield` execution pause করে; recursion-এ base case না থাকলে call stack overflow হতে পারে।

## ৩২টি lesson topic

| # | Topic | মূল ধারণা |
|---:|---|---|
| 01 | JavaScript Overview | Browser-এ JavaScript-এর ভূমিকা ও প্রথম output |
| 02 | document.write() and console.log() | Output/debugging methods |
| 03 | JavaScript Comments | Single-line ও multi-line comments |
| 04 | JavaScript Variables | `let`, `const`, `var`, scope |
| 05 | Primitive Data Types | String, Number, Boolean, null, undefined, BigInt, Symbol |
| 06 | Non-Primitive Data Types | Object, Array, Function, reference behaviour |
| 07 | JavaScript Operators | Arithmetic, comparison, logical, assignment, special operators |
| 08 | If Else Statement | Conditional branching |
| 09 | Switch Case | Multiple discrete choices |
| 10 | Basic For Loop | Counter-controlled repetition |
| 11 | Loop Break and Continue | Loop flow control |
| 12 | While Loop | Condition-controlled repetition |
| 13 | Do While Loop | At-least-once loop execution |
| 14 | JavaScript Function | Reusable function declaration/expression |
| 15 | Function Parameter | Inputs, arguments ও default values |
| 16 | Function Return | Function output ও early return |
| 17 | JavaScript Object | Properties, methods ও object access |
| 18 | JavaScript Array | Ordered collections ও indexing |
| 19 | For In Loop | Enumerable object keys |
| 20 | For Of Loop | Iterable values |
| 21–23 | Array Methods Parts 1–3 | Common array transformation/search/iteration methods |
| 24–25 | String Methods Parts 1–2 | String inspection ও transformation |
| 26 | JavaScript Date Object | Date creation ও date components |
| 27 | JavaScript Math Object | Rounding, random ও mathematical helpers |
| 28 | JavaScript Numbers | Number conversion, checking ও formatting |
| 29 | Generator Functions | `function*`, `yield`, iterator protocol |
| 30 | Recursive Functions | Base case ও recursive case |
| 31 | Object.hasOwnProperty | Own vs inherited property checks |
| 32 | Set and Map Collections | Unique values ও key-value collections |

## আরও বিস্তারিত শেখার নোট

[বাংলা Study Guide](STUDY-GUIDE-BN.md) পড়ো। সেখানে topic group অনুযায়ী mental model, code-reading checklist, common mistakes ও revision questions দেওয়া আছে।
