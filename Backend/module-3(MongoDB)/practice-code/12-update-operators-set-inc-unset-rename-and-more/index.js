// Lesson 12: Update Operators: $set, $inc, $unset, $rename and More
// বাংলা: $set, $inc, $unset, $rename, $mul, $min, $max, $currentDate.
db.products.updateOne({ sku: 'KB-101' }, { $set: { status: 'active' } }); // field set
 db.products.updateOne({ sku: 'KB-101' }, { $inc: { stock: 5 } }); // numeric field বাড়াও
 db.products.updateOne({ sku: 'KB-101' }, { $unset: { temporaryNote: '' } }); // field remove
 db.products.updateOne({ sku: 'KB-101' }, { $rename: { oldLabel: 'label' } }); // field rename
 db.products.updateOne({ sku: 'KB-101' }, { $currentDate: { updatedAt: true } }); // current date set
