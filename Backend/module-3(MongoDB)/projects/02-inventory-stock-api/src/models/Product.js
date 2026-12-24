// Product schema and model.
const mongoose = require('mongoose'); // Mongoose ODM.

const productSchema = new mongoose.Schema({ // Define allowed product document fields.
  sku: { type: String, required: true, unique: true, trim: true, uppercase: true }, // Unique stock keeping unit.
  name: { type: String, required: true, trim: true, maxlength: 120 }, // Product name.
  category: { type: String, required: true, trim: true }, // Product category.
  price: { type: Number, required: true, min: 0 }, // Selling price cannot be negative.
  stock: { type: Number, required: true, min: 0, default: 0 }, // Inventory count cannot be negative.
  active: { type: Boolean, default: true } // Soft availability flag.
}, { timestamps: true, versionKey: false }); // Track create/update times.

productSchema.index({ category: 1, price: -1 }); // Support category filtering and price sorting.
module.exports = mongoose.model('Product', productSchema); // Export compiled model.
