# MongoDB Module — 5 Practical Projects

এই পাঁচটি project beginner থেকে advanced ক্রমে সাজানো হয়েছে। Node.js ও Express.js module-এর মতোই প্রতিটি project আলাদা folder, package.json, README, `.env.example`, `server.js`, `src/`, seed script এবং HTTP request examples নিয়ে তৈরি।

| # | Project | Level | Main MongoDB skills | Port |
|---:|---|---|---|---:|
| 01 | Student Directory API | Beginner | Native Driver, CRUD, ObjectId, filter, projection, pagination | 4601 |
| 02 | Inventory & Stock Control API | Beginner–Intermediate | Mongoose schema, validation, index, `$inc`, atomic stock update | 4602 |
| 03 | Blog & Knowledge Base API | Intermediate | Embedded documents, `$push`, text search, `$unwind`, `$group` | 4603 |
| 04 | Sales Analytics & Reporting API | Intermediate–Advanced | References, `$lookup`, `$group`, `$facet`, aggregation metrics | 4604 |
| 05 | Helpdesk Ticketing & Activity API | Advanced | References, populate, indexes, audit log, transactions | 4605 |

## Recommended order

1. Complete Project 01 first. Understand how the official MongoDB Node.js Driver talks to a collection.
2. Complete Project 02. Rebuild CRUD with Mongoose schemas, validation and indexes.
3. Complete Project 03. Learn when to embed data and how to search/report on arrays.
4. Complete Project 04. Practise references and aggregation pipelines across collections.
5. Complete Project 05. Build a multi-collection workflow with transaction consistency.

## Run a project

From `Backend/`:

```powershell
cd "module-3(MongoDB)/projects/01-student-directory-api"
npm install
copy .env.example .env
```

Set `MONGODB_URI` in `.env`, then run:

```powershell
npm run seed
npm start
```

Each project has its own database name in `.env.example`, so its sample seed script does not touch the other project databases. Never point a destructive seed script at a production database.

## Run through Backend shortcuts

After installing dependencies in the chosen project folder and configuring its `.env`, you can start it from `Backend/`:

```powershell
npm run mongodb:project:01
npm run mongodb:project:02
npm run mongodb:project:03
npm run mongodb:project:04
npm run mongodb:project:05
```

Each project runs on its own port. You can keep multiple APIs running at the same time if their ports are free.

## Project learning checklist

- [ ] I can explain the purpose of every collection and field.
- [ ] I can explain why a document is embedded or referenced.
- [ ] I can write and test each CRUD endpoint without copying.
- [ ] I can explain every index and the query it supports.
- [ ] I can explain each aggregation stage in order.
- [ ] I can explain what happens when a validation or database error occurs.
- [ ] I can use `.env` without committing secrets.
- [ ] I can explain why Project 05 requires a replica set or sharded cluster for transactions.

## Important

These are educational backend projects, not production-ready applications. Before deployment, add authentication, authorization, stricter request validation, rate limiting, logging/monitoring, automated integration tests, backups and deployment configuration.
