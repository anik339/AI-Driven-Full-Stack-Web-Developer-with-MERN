# Module 03 — MongoDB Practice Lab

**42 lessons · 20 query challenges · 5 practical projects · MongoDB Shell + Compass + Atlas · Aggregation · Indexing · Node.js Driver · Mongoose · Express integration**

এই module-টি তোমার MongoDB class-এর screenshot-এ থাকা 32টি topic ধরে তৈরি করা হয়েছে। একই topic-গুলো রাখা হয়েছে; পরে MERN backend development-এর জন্য প্রয়োজনীয় 10টি practical topic যোগ করা হয়েছে।

## Learning path

1. MongoDB fundamentals ও installation
2. Community Server, `mongosh`, Compass এবং Atlas connection
3. Database, collection ও CRUD operations
4. Query operators, projection, sorting, pagination এবং text search
5. Aggregation: `$match`, `$group`, `$lookup`, `$facet`, `$addFields` ও expression operators
6. Index, data modeling, validation, transaction ও security
7. Official Node.js Driver, Mongoose এবং Express REST API integration

## Setup

### Option A — Local MongoDB Community Server

Install MongoDB Community Server and MongoDB Shell (`mongosh`). Start the MongoDB service, then check:

```powershell
mongosh --version
mongosh "mongodb://127.0.0.1:27017/mern_learning"
```

### Option B — MongoDB Atlas

1. Create an Atlas cluster.
2. Create a database user with only the permissions needed for learning.
3. Add your current IP address to the Atlas Network Access list.
4. Copy the connection string and replace the placeholder username/password.
5. Never commit the URI or password to GitHub.

## Prepare sample data

Run from the repository's `Backend/` directory:

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/00-setup-sample-data/index.js"
```

For Atlas, replace the local URI with your Atlas URI. The setup script resets only the three learning collections: `students`, `products`, and `orders`.

## Lesson index

| # | Topic | Runtime |
|---:|---|---|
| 01 | [Introduction to MongoDB](practice-code/01-introduction-to-mongodb/) | mongosh |
| 02 | [Install MongoDB Community Server and mongosh](practice-code/02-install-mongodb-community-server-and-mongosh/) | mongosh |
| 03 | [Set Up MongoDB Compass GUI](practice-code/03-set-up-mongodb-compass-gui/) | mongosh |
| 04 | [Connect to MongoDB Atlas](practice-code/04-connect-to-mongodb-atlas/) | mongosh |
| 05 | [Database-Related Methods](practice-code/05-database-related-methods/) | mongosh |
| 06 | [Create and Drop Databases](practice-code/06-create-and-drop-databases/) | mongosh |
| 07 | [Create and Drop Collections](practice-code/07-create-and-drop-collections/) | mongosh |
| 08 | [Insert One and Insert Many Documents](practice-code/08-insert-one-and-insert-many-documents/) | mongosh |
| 09 | [Read Data with find() and findOne()](practice-code/09-read-data-with-find-and-findone/) | mongosh |
| 10 | [Projection in MongoDB](practice-code/10-projection-in-mongodb/) | mongosh |
| 11 | [Update One and Update Many Documents](practice-code/11-update-one-and-update-many-documents/) | mongosh |
| 12 | [Update Operators: $set, $inc, $unset, $rename and More](practice-code/12-update-operators-set-inc-unset-rename-and-more/) | mongosh |
| 13 | [Delete One and Delete Many Documents](practice-code/13-delete-one-and-delete-many-documents/) | mongosh |
| 14 | [Replace a Document using replaceOne()](practice-code/14-replace-a-document-using-replaceone/) | mongosh |
| 15 | [Query Operators: Comparison, Logical, Element and Evaluation](practice-code/15-query-operators-comparison-logical-element-and-evaluation/) | mongosh |
| 16 | [Sort Documents using sort()](practice-code/16-sort-documents-using-sort/) | mongosh |
| 17 | [Limit and Skip Documents](practice-code/17-limit-and-skip-documents/) | mongosh |
| 18 | [Text Search in MongoDB](practice-code/18-text-search-in-mongodb/) | mongosh |
| 19 | [Select All Data with find({})](practice-code/19-select-all-data-with-find/) | mongosh |
| 20 | [Count Rows / Documents](practice-code/20-count-rows-documents/) | mongosh |
| 21 | [Sort and Limit Query Results](practice-code/21-sort-and-limit-query-results/) | mongosh |
| 22 | [Select by Match Condition](practice-code/22-select-by-match-condition/) | mongosh |
| 23 | [Select by Match Condition with AND / OR](practice-code/23-select-by-match-condition-with-and-or/) | mongosh |
| 24 | [Pattern Matching with Regular Expressions](practice-code/24-pattern-matching-with-regular-expressions/) | mongosh |
| 25 | [Select Documents using $in and $nin](practice-code/25-select-documents-using-in-and-nin/) | mongosh |
| 26 | [Projection Practice](practice-code/26-projection-practice/) | mongosh |
| 27 | [Skip and Limit Practice](practice-code/27-skip-and-limit-practice/) | mongosh |
| 28 | [Group Documents using $group](practice-code/28-group-documents-using-group/) | mongosh |
| 29 | [Group by SUM, AVG, MAX and MIN](practice-code/29-group-by-sum-avg-max-and-min/) | mongosh |
| 30 | [Join Collections using $lookup](practice-code/30-join-collections-using-lookup/) | mongosh |
| 31 | [Use the $facet Operator](practice-code/31-use-the-facet-operator/) | mongosh |
| 32 | [Add New Fields with $addFields / $set](practice-code/32-add-new-fields-with-addfields-set/) | mongosh |
| 33 | [Aggregation Pipeline: $match, $project, $sort, $limit, $skip](practice-code/33-aggregation-pipeline-match-project-sort-limit-skip/) | mongosh |
| 34 | [Aggregation Expression Operators](practice-code/34-aggregation-expression-operators/) | mongosh |
| 35 | [Indexes and Query Performance](practice-code/35-indexes-and-query-performance/) | mongosh |
| 36 | [MongoDB Data Modeling: Embed vs Reference](practice-code/36-mongodb-data-modeling-embed-vs-reference/) | mongosh |
| 37 | [Schema Validation with $jsonSchema](practice-code/37-schema-validation-with-jsonschema/) | mongosh |
| 38 | [Transactions and Atomicity](practice-code/38-transactions-and-atomicity/) | mongosh |
| 39 | [Backup, Restore and Database Security Basics](practice-code/39-backup-restore-and-database-security-basics/) | mongosh |
| 40 | [Connect Node.js to MongoDB using the Official Driver](practice-code/40-connect-node-js-to-mongodb-using-the-official-driver/) | Node.js |
| 41 | [Mongoose: Schema, Model and CRUD](practice-code/41-mongoose-schema-model-and-crud/) | Node.js |
| 42 | [Integrate MongoDB with Express REST API](practice-code/42-integrate-mongodb-with-express-rest-api/) | Node.js |

## Node.js Driver, Mongoose and Express setup

These lessons use Node.js rather than the MongoDB shell. The module has its own `package.json` for the official `mongodb` driver, Mongoose, Express and dotenv.

```powershell
cd "Backend/module-3(MongoDB)"
npm install
copy .env.example .env
```

Open `.env` and set your own `MONGODB_URI`. Then run:

```powershell
npm run lesson:40
npm run lesson:41
npm run api
```

The API starter runs on port 4500. Do not put real credentials in source code.

## Practice challenges

```powershell
npm run problems
```

There are 20 MongoDB query challenges. Each task has a starter `challenge.js`, a reference `solution.js`, and a Bengali explanation. Try the starter first; the presence of a solution does not mean you have completed the exercise.

## Five practical projects

The `projects/` folder contains five standalone MongoDB backend projects, arranged from beginner to advanced. Each has its own `package.json`, `.env.example`, `README.md`, `server.js`, `src/`, seed script and `API-EXAMPLES.http`.

| # | Project | Main skills |
|---:|---|---|
| 01 | Student Directory API | Native Driver, CRUD, ObjectId, filter, projection, pagination |
| 02 | Inventory & Stock Control API | Mongoose, schema validation, indexes, `$inc`, atomic stock updates |
| 03 | Blog & Knowledge Base API | Embedded comments, text search, `$push`, aggregation |
| 04 | Sales Analytics & Reporting API | References, `$lookup`, `$group`, `$facet`, reporting |
| 05 | Helpdesk Ticketing & Activity API | References, populate, audit logs, multi-document transactions |

Full project guide: [projects/README.md](projects/README.md).

Run a project from `Backend/` after installing its dependencies and configuring its `.env`:

```powershell
npm run mongodb:project:01
npm run mongodb:project:02
npm run mongodb:project:03
npm run mongodb:project:04
npm run mongodb:project:05
```

Each project has its own seed command, for example `npm run mongodb:project:01:seed`. Project 05 transactions require a replica set or sharded cluster; a MongoDB Atlas cluster is suitable.

## Important concepts you must understand

- MongoDB is a document database; documents are BSON records inside collections.
- `_id` is the primary identifier and is indexed by default.
- `find()` returns a cursor; `findOne()` returns one matching document or `null`.
- Update methods normally use update operators such as `$set`; `replaceOne()` replaces the document body.
- Aggregation stages run in order; each stage transforms the documents passed to the next stage.
- `$lookup` is a left outer join-like operation; it does not mean relational joins are always the best schema design.
- Indexes improve selected reads but consume storage and slow writes.
- Multi-document transactions require a replica set or sharded cluster.
- Mongoose is an ODM; it is not MongoDB itself.
- Never expose database credentials or allow unvalidated user input to become arbitrary MongoDB filters.

## Verification

```powershell
npm run verify
npm run problems
```

The verification checks the module structure and JavaScript syntax. It does not prove that a live MongoDB server, Atlas account, or every query is working. Run the lessons against your own local server or Atlas to verify database behavior.

## Sources

- [MongoDB Manual](https://www.mongodb.com/docs/manual/)
- [MongoDB Shell (`mongosh`)](https://www.mongodb.com/docs/mongodb-shell/)
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
