# বাংলা Code Tour — Stockroom

## প্রথমে কীভাবে পড়বে

1. README.md দেখে দুই terminal-এ backend এবং frontend চালাও।
2. index.html-এ dashboard, table ও তিনটি dialog দেখো।
3. styles.css-এ grid, breakpoint এবং table overflow দেখো।
4. js/api.js-এ fetch ও HTTP method বোঝো।
5. js/ui.js-এ প্রতিটি pure function আলাদা করে পড়ো।
6. js/app.js-এ state, event listener, form validation ও load() দেখো।
7. server.js কীভাবে একই origin থেকে backend-এর কাছে request forward করে বোঝো।
8. tests/client.test.js পড়ো এবং npm test চালাও।

## নিজে পরিবর্তন করার অনুশীলন

- Search-এ category যোগ করো।
- একটি নতুন sorting option তৈরি করো।
- Low stock threshold পরিবর্তন করলে stockStatus ও summarize-এর logic একইভাবে বদলাতে হবে।
- CSV export-এর column পরিবর্তন করো।
- Error response দেখার জন্য temporary product-এর stock-এর চেয়ে বেশি remove করার চেষ্টা করো।
- API-এর limit 100-এর বদলে pagination ভবিষ্যতে যোগ করার পরিকল্পনা লিখো।

## Interview-এ ব্যাখ্যা

Frontend নিজে database-এ সরাসরি access করে না। Fetch request local proxy হয়ে Express API-তে যায়। Mongoose model MongoDB-এর সঙ্গে কাজ করে। Stock decrease-এর সময় backend query শর্ত দেয়: বর্তমান stock পর্যাপ্ত হলেই update হবে। তাই শুধু browser-এর validation-এর ওপর নির্ভর করা হয় না।

এই project তোমার আগে শেখা HTML, CSS, JavaScript, Node.js, Express ও MongoDB একসঙ্গে revision করার জন্য। আগে নিজে পরিবর্তন করে বোঝো, তারপর portfolio-তে নিজের কাজের বিবরণ দাও। React বা authentication এই পর্যায়ে যোগ করা হয়নি।
