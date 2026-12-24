// Product catalog model.
const mongoose = require('mongoose'); // ODM.
const schema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true, uppercase: true, trim: true }, // Unique SKU.
  name: { type: String, required: true, trim: true }, // Product name.
  category: { type: String, required: true, trim: true }, // Product category.
  price: { type: Number, required: true, min: 0 } // Unit price.
}, { timestamps: true, versionKey: false }); // Timestamps.
module.exports = mongoose.model('Product', schema); // Export.
