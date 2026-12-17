# Backend Code Tour — Node.js ও Express.js

এই guide-এ Backend-এর code কীভাবে সাজানো এবং request কীভাবে চলাচল করে তা ব্যাখ্যা করা হয়েছে। প্রতিটি lesson folder-এর `README.md`-এ ওই lesson-এর নির্দিষ্ট code explanation ও run command আছে।

## ১. Node.js Module 01

Folder: `module-1(node.js)/`

১৮টি lesson-এ Node runtime, architecture/event loop, global objects, custom ও built-in modules, File System, HTTP server, manual routing, URL/query parsing, synchronous/asynchronous code, callbacks, Promises, async/await, environment variables, JSON file handling, npm ও debugging রয়েছে।

Node.js হলো browser-এর বাইরে JavaScript চালানোর runtime। `require()` module load করে, `module.exports` code share করে, `fs` file system access দেয়, `http` raw HTTP server তৈরি করে। I/O কাজ asynchronous হলে event loop অন্য কাজ চালাতে পারে; `await` Promise-এর result আসা পর্যন্ত async function-এর execution suspend করে, পুরো Node process freeze করে না।

## ২. Express.js Module 02 — ৩০টি lesson

Folder: `module-2(Express.js)/practice-code/`

| Lesson | বিষয় |
|---:|---|
| 01–10 | Express setup, Postman, routes, params/query, request/response, status, HTML/JSON, GET/POST/PUT/DELETE |
| 11 | Nodemon |
| 12–14 | libuv/event loop, V8, AI API integration concepts |
| 15 | Custom middleware ও `next()` |
| 16 | Request body validation |
| 17 | Central error handling |
| 18 | Express Router ও controllers |
| 19 | Static files ও CORS basics |
| 20 | API security ও testing |
| 21 | Middleware request lifecycle |
| 22 | Multer ও multipart file upload |
| 23 | Third-party middleware: Morgan, CORS, Helmet |
| 24 | Cookie set/read/clear, signed cookie |
| 25 | `.gitignore`, `.env`, `dotenv` |
| 26 | Industry-inspired folder structure |
| 27–29 | REST API project: setup, CRUD, error handling |
| 30 | Undefined route / 404 |

প্রতিটি lesson চালানোর command `Backend/` থেকে `npm run express:lesson:NN`। Lesson 01–30-এর `README.md` ও `requests.http` আলাদা করে পড়বে।

## ৩. Express request lifecycle

```text
HTTP Request
   ↓
Application middleware (registered order)
   ↓
Route matching (method + path)
   ↓
Route middleware / validation
   ↓
Controller
   ↓
Service / business rules
   ↓
Repository / data source
   ↓
HTTP Response (status + headers + body)
```

কোনো route match না করলে 404 middleware চলে। কোনো error `next(error)` দিয়ে পাঠানো হলে চার-parameter error handler চলে। 404 handler এবং error handler একই জিনিস নয়।

## ৪. আজকের নতুন বিষয়গুলোর ব্যাখ্যা

### Middleware

Middleware-এর parameter `(req, res, next)`। `req` request, `res` response এবং `next` পরের middleware/route-এ control পাঠায়। Global middleware `app.use()` দিয়ে, route middleware নির্দিষ্ট route-এর আগে register হয়। Order গুরুত্বপূর্ণ।

### Multipart ও Multer

File upload সাধারণত `multipart/form-data` format-এ হয়। Multer multipart request parse করে; `upload.single('file')` হলে field name `file` হতে হবে। `req.file`-এ file metadata পাওয়া যায়। File size, allowed types, generated filename ও storage location নির্ধারণ করতে হয়। MIME/extension check একাই production security guarantee নয়।

### Third-party middleware

- `morgan`: request log করে।
- `helmet`: security-related response headers যোগ করে।
- `cors`: browser cross-origin policy-এর জন্য response headers দেয়।
- `cookie-parser`: Cookie header parse করে।
- `multer`: multipart form parse করে।

একটি middleware package authentication বা authorization-এর বিকল্প নয়।

### Cookies

`res.cookie()` browser-কে cookie পাঠায়; `cookie-parser` incoming cookie `req.cookies` বা signed cookie `req.signedCookies`-এ দেয়। `httpOnly`, `secure`, `sameSite`, expiry ও path বুঝে configure করতে হয়। Signed cookie tampering detect করতে পারে; এটি encryption বা full login system নয়।

### Environment variables

`.env` local configuration রাখে, `dotenv` তা `process.env`-এ load করে এবং `.gitignore` local secret Git থেকে বাদ দেয়। `.env.example` commit করা যায়, কিন্তু real `.env` নয়। Git-এ secret একবার commit হলে শুধু file delete যথেষ্ট নয়—secret rotate/revoke করতে হয়।

### Industry folder structure

`server.js` server start করে; `app.js` app configure করে; routes URL map করে; controllers HTTP request/response handle করে; services business rules রাখে; repositories data source access করে; middleware common request behavior handle করে। ছোট project-এ সব layer দরকার নাও হতে পারে, কিন্তু দায়িত্ব আলাদা রাখলে project maintain করা সহজ হয়।

### REST API

GET read, POST create, PUT complete replacement, PATCH partial update, DELETE delete। Status code-এর উদাহরণ: 200 success, 201 created, 204 no content, 400 invalid request, 401 unauthenticated, 403 forbidden, 404 not found, 500 unexpected server error।

## ৫. Project 06 — Course Library API

Folder: `module-2(Express.js)/projects/06-course-library-api/`

এই project-এ নতুন ক্লাসের বিষয়গুলো একসঙ্গে আছে।

- `server.js`: HTTP server start/shutdown।
- `src/app.js`: Express app ও middleware order।
- `src/config/env.js`: dotenv ও configuration validation।
- `src/routes/`: API endpoint mapping।
- `src/controllers/`: request/response logic।
- `src/services/`: validation ও business rules।
- `src/repositories/`: data access abstraction।
- `src/middleware/`: Multer, 404, error handler।
- `src/routes/sessionRoutes.js`: signed demo cookie।
- `app.test.js`: CRUD, cookies, upload ও 404 automated tests।

**Storage limitation:** course records in-memory; server restart হলে reset হবে। MongoDB যুক্ত করা হয়নি। Cookie demo real authentication নয়। Upload demo public local file storage ব্যবহার করে।

## ৬. Project 06 run/test

`Backend/` folder থেকে:

```powershell
npm install
Copy-Item "module-2(Express.js)/projects/06-course-library-api/.env.example" "module-2(Express.js)/projects/06-course-library-api/.env"
npm run express:project:06
```

অন্য terminal-এ:

```powershell
npm run express:test
npm run express:verify
npm run express:problems:all
```

Frontend client: `frontend/projects/06-course-library-client/` — Live Server দিয়ে open করবে। `.env`-এর `CLIENT_ORIGIN`-এর সঙ্গে Live Server origin হুবহু মিলতে হবে।

## ৭. Backend code বুঝে পড়ার checklist

- `package.json` থেকে dependencies ও scripts বোঝো।
- Entry point খুঁজে বের করো (`server.js`/`index.js`)।
- App setup ও middleware order পড়ো।
- একটি endpoint-এর route → controller → service → repository flow trace করো।
- Request body/query/params/header কোথা থেকে আসে দেখো।
- Success এবং failure status code দেখো।
- Test file-এ expected behavior খুঁজে বের করো।
- `.env`, `.gitignore`, uploads ও generated data commit হচ্ছে কি না যাচাই করো।

## ৮. পরবর্তী MERN ধাপ

React, MongoDB, Mongoose, authentication/authorization, integration testing, deployment, monitoring ও production security এখনো আলাদা শেখার বিষয়। এই repository সেগুলো complete হয়েছে বলে দাবি করে না।
