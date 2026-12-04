# Common Errors — বাংলায় সমাধান

**`npm error ENOENT ... package.json`**: তুমি ভুল Folder-এ Command দিচ্ছ। VS Code-এ `Task-Manager-REST-API` Folder Open করো, Terminal-এ `dir package.json` দেখো।

**`Cannot find module 'express'`**: `npm install` চালাও। ইন্টারনেট প্রয়োজন; node_modules GitHub-এ push করার দরকার নেই।

**`EADDRINUSE: 4500`**: Port 4500 অন্য server ব্যবহার করছে। আগের Terminal-এ `Ctrl+C`; অথবা PowerShell-এ `$env:PORT=4506; npm start`। তখন URL হবে `http://localhost:4506`।

**`Cannot GET /api/...`**: Route ভুল। `docs/API-REFERENCE.md`-এ URL দেখো।

**`400 VALIDATION_ERROR`**: Request body ভুল। `title` ৩–১২০ character, allowed status/priority, valid date ব্যবহার করো।

**`404 TASK_NOT_FOUND`**: UUID ভুল বা Task আগেই delete করা হয়েছে। List API থেকে ID নাও।

**`data/tasks.json` দেখা যায় না**: প্রথম Create বা `npm run seed` চালানোর পর তৈরি হবে। GitHub-এ local task data upload হয় না।

**`npm test` fails before running**: Express dependency install করেছ কি না দেখো (`npm install`)। তারপর Node version (`node -v`) পরীক্ষা করো (Node 18+ প্রয়োজন)।

**Data file malformed**: JSON হাতে edit করলে invalid হতে পারে। নিজের গুরুত্বপূর্ণ data backup করে সংশোধন করো। Data file নিজে নিজে delete করবে না।
