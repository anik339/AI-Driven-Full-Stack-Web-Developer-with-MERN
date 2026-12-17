# Express.js Module 02 — শুরু করার বাংলা গাইড

এই module-এ ৩০টি runnable lesson, ৬০টি Express problem এবং ৬টি API project আছে। নতুন lesson ২১–৩০-এ আজকের class-এর middleware, Multer, third-party middleware, cookies, dotenv, industrial folder structure, REST API এবং 404 topic যুক্ত করা হয়েছে।

## প্রথম setup

VS Code-এ repository-এর `Backend/` folder open করে terminal-এ চালাও:

```powershell
node -v
npm install
npm run express:verify
```

Node.js 18 বা newer প্রয়োজন।

## Lesson চালানো

```powershell
npm run express:lesson:01
npm run express:lesson:21
npm run express:lesson:22
```

Lesson 01–30-এর যেকোনো একটি command চালাও। Server চললে terminal খোলা রাখবে এবং browser/Postman-এ printed URL open করবে। Stop: `Ctrl + C`।

## আজকের নতুন lesson-এর ক্রম

1. Middleware কীভাবে request/response cycle-এ চলে।
2. Multer দিয়ে multipart form ও file upload।
3. Morgan, Helmet, CORS-এর মতো third-party middleware।
4. Cookie set, read, signed cookie ও clear করা।
5. `.env`, `.gitignore`, `dotenv` ও `process.env`।
6. Routes, controllers, services, repositories ও middleware আলাদা রাখা।
7. REST API project setup।
8. CRUD route, params ও validation।
9. Error handling ও API response।
10. Undefined route-এর জন্য 404 fallback।

## Problem solving

```powershell
npm run express:problems:all
npm run express:problems:outputs
```

এগুলো reference `solution.js` পরীক্ষা করে; learner-এর `challenge.js` নিজে complete হয়েছে কি না তা দাবি করে না।

## Projects

`projects/`-এ ছয়টি practical API project আছে। নতুন `06-course-library-api` project-এ এই class-এর নতুন বিষয়গুলো একসঙ্গে প্রয়োগ করা হয়েছে। তার সঙ্গে matching frontend client রয়েছে `frontend/projects/06-course-library-client/`-এ।

## গুরুত্বপূর্ণ সতর্কতা

- `.env` commit করবে না; `.env.example` safe template।
- Upload folder-এর generated files GitHub-এ push করবে না।
- Demo cookie-কে real authentication মনে করবে না।
- CORS authentication নয়।
- Local in-memory/JSON storage production database নয়।
- Code মুখস্থ না করে request থেকে response পর্যন্ত flow trace করবে।
