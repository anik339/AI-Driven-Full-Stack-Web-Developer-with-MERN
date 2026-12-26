// Lesson 41: Mongoose: Schema, Model and CRUD
// বাংলা: Mongoose connection, schema, model, validation, CRUD methods.
// This file is a Node.js script. Run after npm install and .env setup.
const mongoose = require('mongoose'); // Mongoose ODM import
require('dotenv').config(); // environment config load
const studentSchema = new mongoose.Schema({ // document structure define
  name: { type: String, required: true, trim: true }, // required trimmed name
  email: { type: String, required: true, unique: true, lowercase: true }, // unique email
  age: { type: Number, min: 1, max: 120 }, // age validation
  department: { type: String, enum: ['CSE', 'EEE', 'BBA'] } // allowed values
}, { timestamps: true }); // createdAt ও updatedAt auto
const Student = mongoose.model('Student', studentSchema); // model তৈরি
async function main() { // async runner
  try { // connect ও CRUD
    await mongoose.connect(process.env.MONGODB_URI); // database connect
    const student = await Student.findOne({ email: 'nayeem@example.com' }).lean(); // read
    console.log(student); // result print
  } finally { // cleanup
    await mongoose.disconnect(); // connection close
  }
}
main().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}); // error handler
