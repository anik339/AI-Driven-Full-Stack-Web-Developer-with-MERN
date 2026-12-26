# Code Readability & Interview Revision Guide

এই গাইডটি React শুরু করার আগের learning stage-এর জন্য। Code মুখস্থ না করে data flow, input, output, error path এবং পরিবর্তনের জায়গা বুঝুন। Existing folder structure ও project behaviour অক্ষত রেখে নির্বাচিত JavaScript formatting এবং bilingual comments উন্নত করা হয়েছে।

## কোথা থেকে শুরু করবেন

| Learning area | কোথায় পড়বেন | কীভাবে practice করবেন |
|---|---|---|
| HTML, CSS, responsive design | `frontend/modules/` (01–05) | HTML structure খুলুন, stylesheet থেকে একটি layout পরিবর্তন করুন |
| JavaScript fundamentals & DOM | `frontend/modules/` (06–07) | input থেকে function, তারপর DOM output trace করুন |
| Async JavaScript | `frontend/modules/` (08) | Promise, fetch, async/await, try/catch ও loading/error state বুঝুন |
| OOP | `frontend/modules/module-9/` | class, private fields, inheritance, composition, CodeTrack project |
| Node.js | `Backend/module-1(node.js)/` | practice-code → problem-solving → projects; built-ins ও file-based CRUD |
| Express.js | `Backend/module-2(Express.js)/` | routes, middleware, validation, error handling ও REST API |
| MongoDB | `Backend/module-3(MongoDB)/` | mongosh queries → driver/Mongoose → API projects |
| Interview checklist | [INTERVIEW-REVISION.md](../INTERVIEW-REVISION.md) | উত্তর নিজের ভাষায় বলুন, তারপর বাস্তবে code চালান |

## How to read a file

1. Imports: কোন dependency বা helper দরকার?
2. State/config: data কোথা থেকে আসে? কোন values পরিবর্তনযোগ্য?
3. Function: input কী, return/output কী, error হলে কী ঘটে?
4. Business rule: কেন validation, conditional update বা transaction ব্যবহার হয়েছে?
5. Caller: VS Code-এ Find All References (Shift+F12) করে function কোথা থেকে call হয়েছে দেখুন।
6. Tests: expected behaviour বুঝে একটি নতুন edge case যোগ করুন।

## Full-stack example: Stockroom

Frontend: `frontend/projects/07-inventory-stock-client/`

- `index.html`, `styles.css`: markup, form IDs, layout ও responsive design।
- `js/app.js`: DOM events, shared state, rendering, modal এবং submit।
- `js/api.js`: HTTP request/response boundary। API URL বা error handling বদলাতে এখানে দেখুন।
- `js/ui.js`: filter, summary, row rendering এবং CSV export।
- `server.js`: local HTTP server ও backend proxy।
- `tests/client.test.js`: frontend logic এবং proxy behaviour।

Backend: `Backend/module-3(MongoDB)/projects/02-inventory-stock-api/`

- `server.js`: environment → MongoDB connect → Express listen।
- `src/app.js`: requests, validation, product CRUD ও atomic stock changes।
- `src/models/Product.js`: product schema, defaults, validation ও indexes।
- `seed.js`: sample data; existing collection reset করে, তাই শুধু disposable database-এ চালান।

Flow: form submit → controller → API module → proxy → Express route → Mongoose model → MongoDB → response → refresh/render.
Example change: add a product field in the model, allow it in routes, include it in the form/API payload and renderer, then add test cases. শুধু HTML পরিবর্তন করলে database field তৈরি হয় না।

## Debugging checklist

- Browser DevTools Console/Network দেখুন; request URL, method, status ও JSON shape মিলান।
- 502: proxy চালু আছে কিন্তু backend reachable কি না দেখুন (Stockroom 5507, Inventory API 4602)।
- 400: request body ও schema validation মিলান; 404: path/ID; 409: duplicate বা stock conflict।
- MongoDB transaction exercise: local replica set PRIMARY হতে হবে।
- Change one thing at a time; run the relevant tests; inspect `git diff` before committing।
- `node_modules/`, `.env` এবং local data GitHub-এ push করবেন না।

## Comment and formatting conventions

- English technical terms রাখুন; কঠিন কারণ ও change points বাংলায় লিখুন।
- Comment explains **why**, assumptions, validation or boundaries; obvious syntax পুনরাবৃত্তি নয়।
- Two-space indentation; meaningful names; separate logical steps. Existing code-এর naming ও API contracts শুধুমাত্র formatting-এর জন্য rename করবেন না।
- `.editorconfig` নতুন edits-এর জন্য shared defaults। VS Code-এ Format Document করার আগে scoped file select করুন; পুরো repository একসাথে auto-format করার প্রয়োজন নেই।

## Repeatable revision

Repository root থেকে PowerShell:

```powershell
npm --prefix Backend run verify
npm --prefix Backend run express:verify
npm --prefix "Backend/module-3(MongoDB)" run verify
npm --prefix "frontend/modules/module-9/project" test
npm --prefix "frontend/projects/07-inventory-stock-client" test
```

এগুলো structural/syntax ও selected project tests; live DB/HTTP coverage-এর বিকল্প নয়। Project README অনুযায়ী dependencies install করে live API test করুন।

প্রতি revision session-এ একটি project নিজে থেকে চালান, একটি feature পরিবর্তন করুন, একটি error reproduce করুন, তারপর নিজের ভাষায় design explain করুন। Prepared exercises-এর সংখ্যা completion বা mastery প্রমাণ করে না।
