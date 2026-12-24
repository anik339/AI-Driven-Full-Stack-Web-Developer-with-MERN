// Lesson 20: Count Rows / Documents
// বাংলা: countDocuments, estimatedDocumentCount এবং accurate count.
print('Filtered count:', db.students.countDocuments({ active: true })); // filter অনুযায়ী exact count
print('Estimated collection count:', db.students.estimatedDocumentCount()); // দ্রুত আনুমানিক count
