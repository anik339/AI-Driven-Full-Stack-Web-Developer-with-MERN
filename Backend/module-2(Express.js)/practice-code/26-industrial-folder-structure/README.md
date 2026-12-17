# Lesson 26 — Express.js Industrial-Style Folder Structure

**বাংলায় ধারণা:** বড় application-এ সব route, validation, database logic এবং server startup একটি `index.js`-এ রাখলে maintain করা কঠিন হয়। তাই দায়িত্ব অনুযায়ী file/folder ভাগ করা হয়।

## Folder map

```text
26-industrial-folder-structure/
├── index.js                       # server start
├── src/
│   ├── app.js                     # Express app + middleware registration
│   ├── routes/healthRoutes.js     # URL + HTTP method mapping
│   ├── controllers/healthController.js # request -> response
│   ├── services/healthService.js  # application/business logic
│   └── middleware/requestLogger.js # shared request behavior
└── README.md
```

## Request কীভাবে চলে?

`index.js` → `src/app.js` → `requestLogger` → `healthRoutes.js` → `healthController.js` → `healthService.js` → JSON response.

## প্রতিটি layer-এর দায়িত্ব

- **Server:** port-এ listen করে; app configure করে না।
- **App:** Express instance তৈরি করে middleware ও routes register করে।
- **Routes:** কোন URL কোন controller চালাবে তা নির্ধারণ করে।
- **Controller:** request থেকে data নেয় এবং HTTP response পাঠায়।
- **Service:** business rule বা reusable application logic রাখে।
- **Middleware:** request/response-এর common কাজ করে, যেমন logging বা authentication check।
- **Repository (পরের project-এ):** data source access-এর দায়িত্ব নেয়।

## চালানো

```powershell
npm run express:lesson:26
```

Open `http://localhost:4326/api/health/`।

## কেন এই structure?

একটি feature বদলাতে হলে সব code খুঁজতে হয় না। Unit test সহজ হয়, দায়িত্ব আলাদা থাকে, এবং পরে JSON repository-কে MongoDB repository দিয়ে বদলানো তুলনামূলক সহজ হয়। Folder structure নিজে কোনো magic rule নয়—team ও project size অনুযায়ী নাম/স্তর বদলাতে পারে।
