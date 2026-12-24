# Lesson 15: Query Operators: Comparison, Logical, Element and Evaluation

**সহজ বাংলা:** $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin, $and, $or, $exists, $type, $regex।

## Learning outcomes

এই lesson শেষে তুমি:
1. Topic-টির উদ্দেশ্য ও syntax ব্যাখ্যা করতে পারবে।
2. Sample dataset-এ query চালিয়ে output বুঝতে পারবে।
3. Query-টি নিজের input দিয়ে পরিবর্তন করে practice করতে পারবে।

## Prerequisites

- MongoDB Community Server + `mongosh`, অথবা MongoDB Atlas account।
- প্রথমে sample dataset setup করো:

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/00-setup-sample-data/index.js"
```

## Run

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/15-query-operators-comparison-logical-element-and-evaluation/index.js"
```

এই lesson-এর file `mongosh` দিয়ে চালাতে হবে।

## Code walkthrough

`index.js`-এ প্রতিটি গুরুত্বপূর্ণ statement-এর পাশে comment দেওয়া আছে। প্রথমে code না চালিয়ে output অনুমান করো, তারপর run করে result মিলিয়ে দেখো।

## Practice

1. Query-তে নিজের একটি condition যোগ করো।
2. Field name বা value পরিবর্তন করে output কীভাবে বদলায় দেখো।
3. ভুল field name দিয়ে query চালিয়ে empty result কেন আসে ব্যাখ্যা করো।
4. একই কাজ Compass GUI এবং `mongosh`—দুই জায়গায় করার চেষ্টা করো।

## Important note

Production database-এ destructive command চালাবে না। CRUD practice-এর আগে database name ও filter যাচাই করবে।
