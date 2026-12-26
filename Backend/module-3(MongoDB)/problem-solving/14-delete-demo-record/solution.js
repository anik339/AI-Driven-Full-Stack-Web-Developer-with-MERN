// Challenge 14: Reference solution
// Task: Delete inactive records from the disposable crud_demo collection.
printjson(db.challenge_demo.insertOne({ name: 'Temporary challenge record', active: false })); // disposable challenge data তৈরি
printjson(db.challenge_demo.deleteMany({ active: false })); // শুধু challenge collection-এর inactive data delete
