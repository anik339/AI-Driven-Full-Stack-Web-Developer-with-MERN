// Lesson 38: Transactions and Atomicity
// বাংলা: single-document atomicity, multi-document transaction, replica set requirement.
// Multi-document transaction-এর জন্য replica set বা sharded cluster প্রয়োজন।
const session = db.getMongo().startSession(); // session শুরু
const sessionDb = session.getDatabase('mern_learning'); // session-bound database
try { // transaction নিরাপদে চালাও
  session.startTransaction(); // transaction শুরু
  sessionDb.transaction_demo.insertOne({ note: 'transaction example', createdAt: new Date() }); // write 1
  sessionDb.transaction_audit.insertOne({ action: 'created', createdAt: new Date() }); // write 2
  session.commitTransaction(); // দুটো write commit
  print('Transaction committed.'); // success message
} catch (error) { // error হলে
  session.abortTransaction(); // সব write rollback
  print('Transaction aborted:', error.message); // error দেখাও
} finally { // যাই হোক session close
  session.endSession(); // session শেষ
}
