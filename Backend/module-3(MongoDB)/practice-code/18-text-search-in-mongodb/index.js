// Lesson 18: Text Search in MongoDB
// বাংলা: text index, $text, $search, textScore.
db.products.createIndex({ name: 'text', description: 'text' }); // text index তৈরি
 db.products.find({ $text: { $search: 'wireless keyboard' } }, { score: { $meta: 'textScore' }, name: 1 }).sort({ score: { $meta: 'textScore' } }); // relevance score অনুযায়ী ফল
