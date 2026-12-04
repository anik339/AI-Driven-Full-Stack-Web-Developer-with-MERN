# Postman দিয়ে API Test (বাংলা)

1. `npm start` চালাও; server: `localhost:4500`।
2. Postman → **Import** → `postman/TaskFlow.postman_collection.json` select করো।
3. Collection variable `baseUrl` = `http://localhost:4500`।
4. প্রথমে `01 - Health` → **Send**। Status 200 দেখবে।
5. `02 - Create task` → Send। 201 দেখবে; Collection test script `taskId` save করবে।
6. `03 - List tasks`, `04 - Get task`, `05 - Complete task`, `06 - Get stats`, `07 - Delete task` একে একে চালাও।
7. `08 - Invalid title (400)` দিলে validation Error দেখতে পাবে।

**Important:** `07 - Delete task` চালানোর পরে `04 - Get task`-এ 404 হবে, কারণ Task delete হয়েছে। 204 Delete Response-এর কোনো JSON body থাকে না।
