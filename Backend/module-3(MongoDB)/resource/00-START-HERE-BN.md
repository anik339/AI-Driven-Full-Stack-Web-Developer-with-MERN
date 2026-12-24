# MongoDB Module — Start Here (বাংলা)

## MongoDB শেখার আগে যা জানা দরকার

- JavaScript object ও array
- JSON format
- Node.js-এর asynchronous function, Promise এবং `async/await`
- HTTP method ও REST API-এর basic ধারণা

## কোন tool কী কাজে লাগে?

| Tool | কাজ |
|---|---|
| MongoDB Community Server | নিজের computer-এ database server চালায় |
| mongosh | command line থেকে MongoDB query চালায় |
| MongoDB Compass | GUI দিয়ে database, collection ও document দেখা/পরিবর্তন |
| MongoDB Atlas | cloud-hosted MongoDB database |
| MongoDB Node.js Driver | Node.js থেকে MongoDB-তে সরাসরি connect |
| Mongoose | Node.js application-এ schema/model/validation সুবিধা |

## Recommended order

1. Community Server + `mongosh` অথবা Atlas setup করো।
2. Compass দিয়ে database browse করো।
3. `practice-code/00-setup-sample-data/` চালিয়ে sample data তৈরি করো।
4. Lesson 01–39 `mongosh` দিয়ে practice করো।
5. Lesson 40–42 চালাতে module-এর `npm install` করো এবং `.env` configure করো।
6. 20টি problem নিজে solve করো।
7. Library API project চালিয়ে CRUD test করো।

## Connection URI

Local:

```text
mongodb://127.0.0.1:27017/mern_learning
```

Atlas:

```text
mongodb+srv://<username>:<password>@<cluster-host>/mern_learning
```

URI-তে `<username>`, `<password>` এবং `<cluster-host>` নিজের account অনুযায়ী বসাবে। URI GitHub-এ push করবে না।

## Common errors

- `mongosh is not recognized`: MongoDB Shell install করো এবং PATH ঠিক করো।
- `ECONNREFUSED`: MongoDB service চালু আছে কি না পরীক্ষা করো।
- Atlas connection timeout: IP Access List, database user, password ও network পরীক্ষা করো।
- `Authentication failed`: database user credentials এবং authentication database যাচাই করো।
- `E11000 duplicate key`: unique index-এ একই value insert করার চেষ্টা হয়েছে।
- Transaction not supported: standalone server-এ multi-document transaction চলে না; replica set/Atlas ব্যবহার করো।

## শেখার নিয়ম

প্রতিটি lesson-এ:
1. README পড়বে।
2. code-এর comment line-by-line বুঝবে।
3. Run করার আগে output অনুমান করবে।
4. নিজের query লিখে পরিবর্তন করবে।
5. Compass এবং mongosh-এর output compare করবে।
6. ভুল result বা error-এর কারণ লিখে রাখবে।
