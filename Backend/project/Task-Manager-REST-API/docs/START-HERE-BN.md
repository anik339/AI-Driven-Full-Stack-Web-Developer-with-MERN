# TaskFlow — শুরু করো এখানে (বাংলা)

এটি **Node.js + Express.js Complete Task Manager REST API** শেখার Project। `npm install` এবং `npm start` দিয়ে API + Browser Dashboard একই সার্ভারে চলবে।

## ১) VS Code-এ চালানোর সবচেয়ে সহজ পদ্ধতি

1. ZIP Extract করো। `Task-Manager-REST-API` Folder VS Code-এ **Open Folder** দিয়ে খোলো।
2. **Terminal → New Terminal**।
3. Terminal-এ নিচের Command চালাও:

```powershell
node -v
npm install
npm run seed
npm start
```

4. Chrome-এ যাও: **http://localhost:4500**
5. API: **http://localhost:4500/api/tasks**
6. বন্ধ করবে: Terminal-এ `Ctrl + C`।

**যদি Terminal ভুল Folder-এ থাকে:** `dir package.json` দিয়ে পরীক্ষা করো। Project Folder-এ `package.json` থাকতে হবে।

## ২) Output কোথায় দেখবে?

- Browser: Dashboard (`localhost:4500`)
- Terminal: Startup message এবং server-side errors
- Postman: GET/POST/PATCH/DELETE-এর JSON API responses
- Disk: `data/tasks.json` (প্রথম Task তৈরি করলে তৈরি হবে)
- Automated tests: `npm test`

## ৩) Code পড়ার ক্রম

1. `server.js` — Server start
2. `src/app.js` — Express middleware ও route setup
3. `src/routes/tasks.js` — API URL ও HTTP methods
4. `src/controllers/tasks-controller.js` — Request/response logic
5. `src/utils/validation.js` — Input checking
6. `src/repositories/task-repository.js` — JSON storage ও concurrency
7. `src/middleware/error-handler.js` — Central error handling
8. `public/app.js` — Browser fetch() + dynamic UI
9. `tests/` — Automated verification

## ৪) গুরুত্বপূর্ণ ধারণা

- **GET** = Read, **POST** = Create, **PATCH** = Partial Update, **DELETE** = Remove
- **200** = OK, **201** = Created, **204** = Delete Success, **400** = Invalid Input, **404** = Not Found
- Middleware = Route handler-এর আগে/পরে request processing
- Repository = Data read/save আলাদা layer
- API validation = Browser bypass করলেও server ভুল data reject করবে
- JSON storage = শেখার জন্য; production-এ database, authentication ইত্যাদি লাগবে

## ৫) নিজে practice করো

প্রথমে Dashboard থেকে ৩টি Task তৈরি করো। এরপর Postman দিয়ে একই API পরীক্ষা করো। পরে `docs/PRACTICE-ROADMAP-BN.md` অনুসরণ করে নিজে Code পরিবর্তন করো।
