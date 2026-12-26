# শুরু এখান থেকে — Full-Stack Web Development Repository

এই repository-টি HTML/CSS থেকে JavaScript, Node.js, Express.js ও MongoDB পর্যন্ত শেখার উপকরণ, assignments, practice problems এবং projects এক জায়গায় রাখে। প্রতিটি module-এর README আগে পড়বে, তারপর code run করবে। কোনো folder-এর নাম দেখে topic skip করবে না।

## ১. প্রথমবার setup

1. ZIP extract করে repository root folder VS Code-এ open করো—যে folder-এ root `README.md`, `index.html`, `frontend/`, `Backend/` আছে।
2. VS Code → Terminal → New Terminal খুলে `pwd`/`Get-Location` দিয়ে নিশ্চিত হও তুমি repository root-এ আছ।
3. Node.js 18 বা newer install আছে কি না দেখো:

```powershell
node -v
npm -v
```

4. Backend dependencies install করো:

```powershell
cd Backend
npm install
```

5. Repository root-এর README ও এই guide bookmark করে রাখো।

## ২. কীভাবে পড়বে

প্রতিটি topic-এর জন্য এই workflow অনুসরণ করো:

1. `README.md` পড়ে topic-এর উদ্দেশ্য বোঝো।
2. `index.js` বা project-এর entry file খুলে code line by line পড়ো।
3. Run command দিয়ে code চালাও।
4. `requests.http` বা Postman দিয়ে request পাঠাও।
5. Output, HTTP status এবং response headers দেখো।
6. `challenge.js`-এ নিজে solution লেখো; `solution.js` আগে দেখে ফেলবে না।
7. নিজের code-এ একটি ছোট পরিবর্তন করো, আবার run করো, এবং পরিবর্তনের ফল নিজের ভাষায় ব্যাখ্যা করো।

## ৩. Frontend learning path

| Module | বিষয় | কোথায় |
|---|---|---|
| 01 | HTML structure, semantic elements, forms, accessibility | `frontend/modules/module-1 (HTML)/` |
| 02 | CSS selectors, cascade, box model, Flexbox, Grid, positioning | `frontend/modules/module-2 (CSS)/` |
| 03 | Tailwind utility classes, responsive utilities, component styling | `frontend/modules/module-3 (Tailwind CSS)/` |
| 04 | Responsive design, Git/GitHub collaboration, AI-assisted workflow | `frontend/modules/module-4 .../` |
| 05 | Claude Code setup and AI-assisted development workflow | `frontend/modules/module-5 (Claude Code Setup)/` |
| 06 | JavaScript fundamentals, variables, data types, operators, conditions, loops, functions | `frontend/modules/module-6.../` |
| 07 | DOM, events, forms and interactive browser behavior | `frontend/modules/module-7.../` |
| 08 | Promises, async/await, APIs and asynchronous JavaScript | `frontend/modules/module-8.../` |
| 09 | Git/GitHub, JavaScript OOP and project organization | `frontend/modules/module-9/` |

Frontend guide: [FRONTEND-CODE-TOUR-BN.md](FRONTEND-CODE-TOUR-BN.md)

## ৪. Backend learning path

### Node.js — Module 01

- 18 runnable lessons
- 50 practice challenges
- 5 practice projects

Folder: `Backend/module-1(node.js)/`

### Express.js — Module 02

- 30 runnable lessons
- 60 practice challenges
- 6 API projects

Folder: `Backend/module-2(Express.js)/`

### MongoDB — Module 03

- 42 lessons, 20 query challenges, 5 API projects
- [MongoDB learning guide](Backend/module-3%28MongoDB%29/README.md)
- [MongoDB problem-solving setup](Backend/module-3%28MongoDB%29/problem-solving/README.md)

Backend guide: [Backend/CODE-TOUR-BN.md](Backend/CODE-TOUR-BN.md)

## ৫. গুরুত্বপূর্ণ Express commands

সব command `Backend/` folder থেকে চালাতে হবে:

```powershell
npm install
npm run express:lesson:21
npm run express:lesson:22
npm run express:lesson:23
npm run express:lesson:24
npm run express:lesson:25
npm run express:lesson:26
npm run express:lesson:27
npm run express:lesson:28
npm run express:lesson:29
npm run express:lesson:30
```

নতুন integrated project:

```powershell
npm run express:project:06
```

যেকোনো active server বন্ধ করতে `Ctrl + C` চাপবে। একই default port-এ একসঙ্গে একাধিক lesson server চালাবে না।

## ৬. Main project links

- [Frontend Projects](frontend/projects/)
- [Assignments](Assignment/)
- [Frontend Problem-Solving Hub](Problem-Solving/)
- [Node.js Projects](Backend/module-1(node.js)/projects/)
- [Express.js Projects](Backend/module-2(Express.js)/projects/)
- [TaskFlow REST API](Backend/project/Task-Manager-REST-API/)
- [Course Library API — backend](Backend/module-2(Express.js)/projects/06-course-library-api/)
- [Course Library Client — frontend](frontend/projects/06-course-library-client/)

## ৭. কী এখনো MERN stack-এর পরের ধাপ

এই repository-তে HTML/CSS/Tailwind/Vanilla JavaScript, Node.js, Express.js, MongoDB ও Mongoose-এর learning material আছে। এটি এখনো সম্পূর্ণ MERN application নয়। React, real authentication/authorization, deployment এবং production monitoring পরবর্তী ধাপ। README-তে কোনো technology-কে completed বলা হয়নি যদি তার code/module এখানে না থাকে।

## ৮. GitHub-এ push

প্রথমে [GITHUB_PUSH_GUIDE_BN.md](GITHUB_PUSH_GUIDE_BN.md) অনুসরণ করো। ZIP-এর মধ্যে `.git` history থাকে না। Existing GitHub repository update করলে তোমার আগের local repository-এর hidden `.git` folder অক্ষত রাখতে হবে।

## ৯. Update history ও পরীক্ষা

- কী কী পরিবর্তন হয়েছে: [CHANGELOG.md](CHANGELOG.md)
- কোন static check pass করেছে এবং কোন API test তোমার PC-তে চালাতে হবে: [QA_REPORT_BN.md](QA_REPORT_BN.md)
