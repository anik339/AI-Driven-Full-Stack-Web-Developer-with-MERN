// Lesson 10: Projection in MongoDB
// বাংলা: কোন field return হবে, inclusion/exclusion এবং _id.
db.students.find({}, { name: 1, email: 1, department: 1, _id: 0 }); // শুধু নির্বাচিত field দেখাও
// একই projection-এ inclusion ও exclusion একসাথে মেশানো যায় না; _id ব্যতিক্রম।
