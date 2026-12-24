// Lesson 06: Create and Drop Databases
// বাংলা: প্রথম write-এ database persist হওয়া, createCollection এবং safe drop.
const sandbox = db.getSiblingDB('mongo_learning_sandbox'); // আলাদা sandbox database ব্যবহার করছি
sandbox.createCollection('temporary_notes'); // প্রথম collection তৈরি
sandbox.temporary_notes.insertOne({ title: 'Safe database demo', createdAt: new Date() }); // sample document যোগ
print('Sandbox collections:', sandbox.getCollectionNames()); // collection list
// WARNING: শুধু sandbox database drop করো; production database কখনো নয়।
sandbox.dropDatabase(); // sandbox database মুছে ফেলা
