// Lesson 42: Integrate MongoDB with Express REST API
// বাংলা: Express + Mongoose CRUD, validation, status codes, central error handling.
// Minimal Express + Mongoose API starter. Run with npm run api after setup.
const express = require('express'); // Express framework
const mongoose = require('mongoose'); // MongoDB ODM
require('dotenv').config(); // .env config
const app = express(); // Express app
app.use(express.json()); // JSON request body parse
const itemSchema = new mongoose.Schema({ // resource schema
  name: { type: String, required: true, trim: true }, // required name
  price: { type: Number, required: true, min: 0 } // non-negative price
}, { timestamps: true }); // timestamps
const Item = mongoose.model('Item', itemSchema); // model
app.get('/api/items', async (req, res, next) => { // list endpoint
  try {
    const items = await Item.find().sort({ createdAt: -1 }).lean();
    res.json({ data: items });
  } // read
  catch (error) {
    next(error);
  } // forward error
});
app.post('/api/items', async (req, res, next) => { // create endpoint
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ data: item });
  } // validate + save
  catch (error) {
    next(error);
  } // forward error
});
app.use((error, req, res, next) => { // central error middleware
  console.error(error); // log server-side detail
  res.status(error.name === 'ValidationError' ? 400 : 500).json({ message: 'Request failed' }); // safe response
});
async function start() { // connect before listening
  await mongoose.connect(process.env.MONGODB_URI); // wait for database
  const port = Number(process.env.PORT) || 4500; // configurable port
  app.listen(port, () => console.log(`MongoDB API listening on ${port}`)); // start server
}
if (require.main === module) start().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // startup failure
module.exports = app; // testable app export
