# MongoDB Practice Code — 42 Lessons

প্রতিটি lesson folder-এ `index.js` এবং Bengali `README.md` আছে। Code-এর পাশে explanatory comment রাখা হয়েছে।

## Before starting

প্রথমে sample dataset তৈরি করো:

```powershell
mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/00-setup-sample-data/index.js"
```

## Lesson index

| # | Topic | Runtime |
|---:|---|---|
| 01 | [Introduction to MongoDB](./01-introduction-to-mongodb/) | mongosh |
| 02 | [Install MongoDB Community Server and mongosh](./02-install-mongodb-community-server-and-mongosh/) | mongosh |
| 03 | [Set Up MongoDB Compass GUI](./03-set-up-mongodb-compass-gui/) | mongosh |
| 04 | [Connect to MongoDB Atlas](./04-connect-to-mongodb-atlas/) | mongosh |
| 05 | [Database-Related Methods](./05-database-related-methods/) | mongosh |
| 06 | [Create and Drop Databases](./06-create-and-drop-databases/) | mongosh |
| 07 | [Create and Drop Collections](./07-create-and-drop-collections/) | mongosh |
| 08 | [Insert One and Insert Many Documents](./08-insert-one-and-insert-many-documents/) | mongosh |
| 09 | [Read Data with find() and findOne()](./09-read-data-with-find-and-findone/) | mongosh |
| 10 | [Projection in MongoDB](./10-projection-in-mongodb/) | mongosh |
| 11 | [Update One and Update Many Documents](./11-update-one-and-update-many-documents/) | mongosh |
| 12 | [Update Operators: $set, $inc, $unset, $rename and More](./12-update-operators-set-inc-unset-rename-and-more/) | mongosh |
| 13 | [Delete One and Delete Many Documents](./13-delete-one-and-delete-many-documents/) | mongosh |
| 14 | [Replace a Document using replaceOne()](./14-replace-a-document-using-replaceone/) | mongosh |
| 15 | [Query Operators: Comparison, Logical, Element and Evaluation](./15-query-operators-comparison-logical-element-and-evaluation/) | mongosh |
| 16 | [Sort Documents using sort()](./16-sort-documents-using-sort/) | mongosh |
| 17 | [Limit and Skip Documents](./17-limit-and-skip-documents/) | mongosh |
| 18 | [Text Search in MongoDB](./18-text-search-in-mongodb/) | mongosh |
| 19 | [Select All Data with find({})](./19-select-all-data-with-find/) | mongosh |
| 20 | [Count Rows / Documents](./20-count-rows-documents/) | mongosh |
| 21 | [Sort and Limit Query Results](./21-sort-and-limit-query-results/) | mongosh |
| 22 | [Select by Match Condition](./22-select-by-match-condition/) | mongosh |
| 23 | [Select by Match Condition with AND / OR](./23-select-by-match-condition-with-and-or/) | mongosh |
| 24 | [Pattern Matching with Regular Expressions](./24-pattern-matching-with-regular-expressions/) | mongosh |
| 25 | [Select Documents using $in and $nin](./25-select-documents-using-in-and-nin/) | mongosh |
| 26 | [Projection Practice](./26-projection-practice/) | mongosh |
| 27 | [Skip and Limit Practice](./27-skip-and-limit-practice/) | mongosh |
| 28 | [Group Documents using $group](./28-group-documents-using-group/) | mongosh |
| 29 | [Group by SUM, AVG, MAX and MIN](./29-group-by-sum-avg-max-and-min/) | mongosh |
| 30 | [Join Collections using $lookup](./30-join-collections-using-lookup/) | mongosh |
| 31 | [Use the $facet Operator](./31-use-the-facet-operator/) | mongosh |
| 32 | [Add New Fields with $addFields / $set](./32-add-new-fields-with-addfields-set/) | mongosh |
| 33 | [Aggregation Pipeline: $match, $project, $sort, $limit, $skip](./33-aggregation-pipeline-match-project-sort-limit-skip/) | mongosh |
| 34 | [Aggregation Expression Operators](./34-aggregation-expression-operators/) | mongosh |
| 35 | [Indexes and Query Performance](./35-indexes-and-query-performance/) | mongosh |
| 36 | [MongoDB Data Modeling: Embed vs Reference](./36-mongodb-data-modeling-embed-vs-reference/) | mongosh |
| 37 | [Schema Validation with $jsonSchema](./37-schema-validation-with-jsonschema/) | mongosh |
| 38 | [Transactions and Atomicity](./38-transactions-and-atomicity/) | mongosh |
| 39 | [Backup, Restore and Database Security Basics](./39-backup-restore-and-database-security-basics/) | mongosh |
| 40 | [Connect Node.js to MongoDB using the Official Driver](./40-connect-node-js-to-mongodb-using-the-official-driver/) | Node.js |
| 41 | [Mongoose: Schema, Model and CRUD](./41-mongoose-schema-model-and-crud/) | Node.js |
| 42 | [Integrate MongoDB with Express REST API](./42-integrate-mongodb-with-express-rest-api/) | Node.js |

Lessons 01–39 are MongoDB Shell scripts. Lessons 40–42 are Node.js scripts and require `npm install` inside `module-3(MongoDB)` plus a configured `.env` file.
