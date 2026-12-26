# Frontend Mastery and Maintenance Guide (বাংলা)

Scope: বর্তমান HTML, CSS, Tailwind CSS, Responsive Design, AI-assisted workflow এবং Vanilla JavaScript-এর Module 01–09, 450 practice challenges, frontend assignments ও ছয়টি featured project। React বা Backend এই ধাপে পরিবর্তন করা হয়নি।

## 1. Module-by-module learning checklist

| Module | যে বিষয়গুলো নিজে বুঝে প্রয়োগ করতে হবে | বিদ্যমান project/lesson-এ নিজে পরিবর্তন করো |
|---|---|---|
| 01 HTML | document structure, semantics, headings, lists, links, table, forms, labels, input types, browser validation, media/alt, metadata, keyboard accessibility | HTML project-এর contact/registration form-এ field, label এবং validation যোগ করো; semantic structure DevTools দিয়ে পরীক্ষা করো |
| 02 CSS | selectors, cascade/specificity, box model, units, font, colour, position, z-index, flexbox, grid, media queries, transitions, reduced motion, overflow | Cards/grid-এর column count ও breakpoint পরিবর্তন, focus style এবং mobile overflow পরীক্ষা |
| 03 Tailwind | utility classes, layout, spacing, responsive variants, hover/focus, CSS build, reusable component patterns | Tailwind practice page-এর card layout ও responsive breakpoint বদলাও; project-এর existing version/build command মেনে চলো |
| 04 Responsive/Git workflow | mobile-first layout, flexible images, navigation, breakpoints, Git change review, merge conflict | Portfolio/blog-এ mobile menu, keyboard navigation, small-screen layout বদলাও |
| 05 AI-assisted development | clear requirements, inspect source, constrain edit scope, verify diff, run tests, protect credentials | একটি small feature নিজে লিখে তারপর AI review নাও; proposed diff না বুঝে apply করো না |
| 06 JavaScript foundation | types, operators, branching, loops, functions, return, objects, arrays, array/string/date/number methods, set/map, recursion | mini cart/expense tracker-এর calculation function, invalid input এবং empty array behaviour বদলাও |
| 07 DOM/events | selectors, attributes, textContent, createElement, event propagation/delegation, form validation, browser storage | Kanban বা Storefront-এ একটি filter বা নতুন control যুক্ত করো; dynamic DOM-এ user input escape করো |
| 08 Async JS | scope, closure, execution order, promises, async/await, fetch, errors, ES modules, destructuring, storage, event loop, retry, debounce, cancellation | Course Library-তে search request flow, stale-response guard, error/loading state বুঝে পরিবর্তন করো |
| 09 Git/OOP | classes, state/behaviour, encapsulation, composition/inheritance tradeoffs, modules, tests, Git change history | CodeTrack task class-এ নতুন property, validation এবং unit test যুক্ত করো |

প্রতিটি module-এর existing README, code index, resources এবং 50টি practice exercise ব্যবহার করো। নতুন করে একই concept-এর dozens of duplicate practice files প্রয়োজন নেই।

## 2. কোড পরিবর্তনের নির্ভরযোগ্য পদ্ধতি

1. README থেকে run command এবং source files বের করো।
2. HTML-এর ID/class/label ও CSS selector চিহ্নিত করো।
3. DevTools Sources/Console/Network দিয়ে event → function → state → render trace করো।
4. source-এর existing data schema ও storage key বুঝে পরিবর্তন করো।
5. valid input, invalid input, empty state, reload persistence ও offline/error scenario বিবেচনা করো।
6. একটি ছোট পরিবর্তন করে পরীক্ষা করো। UI ও data পরিবর্তন একই সঙ্গে বড় refactor করো না।
7. গুরুত্বপূর্ণ formula, validation, API failure, state transition ও non-obvious decision-এর পাশে **কেন** comment লেখো। obvious line-by-line translation এড়িয়ে চলো।
8. `git diff` পড়ো, সংশ্লিষ্ট tests চালাও এবং commit message-এ কাজটি বর্ণনা করো।

## 3. Featured project source map

- [01 Personal Portfolio](projects/01-personal-portfolio/CODE-GUIDE-BN.md)
- [02 E-commerce](projects/02-ecommerce-storefront/CODE-GUIDE-BN.md)
- [03 Analytics Dashboard](projects/03-admin-analytics-dashboard/CODE-GUIDE-BN.md)
- [04 Kanban](projects/04-project-management-kanban/CODE-GUIDE-BN.md)
- [05 Job Portal](projects/05-job-internship-portal/CODE-GUIDE-BN.md)
- [06 Course Library Client](projects/06-course-library-client/CODE-GUIDE-BN.md)

Project 01–05 use `frontend/shared/storage.js` for safe browser persistence. If publishing one of these projects as a separate repository, copy the shared helper too and adjust the relative script path. Project 06 uses its existing Express API separately; credentials and server changes belong to the Backend phase.

## 4. Verify frontend after a change

Run these commands in the repository root (Node.js 22+):

```powershell
npm --prefix frontend ci
npm --prefix frontend run verify
npm --prefix frontend test
npm --prefix frontend/modules/module-9/project run check
npm --prefix frontend/modules/module-9/project test
```

The core learning examples still run with Live Server without npm. The new frontend workspace dependencies are dev-only verification tools, not a framework or runtime requirement for the HTML pages.

Static verification checks JavaScript parsing, local HTML references, title, document language and duplicate IDs. DOM regression tests exercise all six projects, corrupted browser storage, data normalization and asynchronous race handling using a simulated browser and mocked API. They do not replace a real browser, screen-reader, mobile visual or live API test. Run those in final QA.

## 5. Self-revision rule

For every feature you revisit, identify the input, validation, state change, output, and a way to verify it. Write your own explanation next to the most important decision. A code example being present does not prove you have mastered it; changing it independently is the goal.
