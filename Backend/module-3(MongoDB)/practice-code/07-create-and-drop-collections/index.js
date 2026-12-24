// Lesson 07: Create and Drop Collections
// বাংলা: createCollection, listCollections, drop এবং collection options.
const sandbox = db.getSiblingDB('mongo_learning_sandbox'); // practice database
sandbox.demo_records.drop(); // আগের demo collection থাকলে সরাও
sandbox.createCollection('demo_records'); // collection তৈরি // collection তৈরি
printjson(sandbox.getCollectionInfos({ name: 'demo_records' })); // collection metadata দেখা
sandbox.demo_records.drop(); // শুধু demo collection drop
