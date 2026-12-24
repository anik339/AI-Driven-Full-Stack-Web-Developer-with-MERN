// Customer collection model.
const mongoose = require('mongoose'); // ODM.
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true }, // Customer name.
  email: { type: String, required: true, unique: true, lowercase: true, trim: true } // Unique email.
}, { timestamps: true, versionKey: false }); // Audit timestamps.
module.exports = mongoose.model('Customer', schema); // Export model.
