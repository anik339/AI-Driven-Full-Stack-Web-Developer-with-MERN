// Order model references customer and product documents.
const mongoose = require('mongoose'); // ODM.
const schema = new mongoose.Schema({
  orderNo: { type: String, required: true, unique: true }, // Human-readable order number.
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, // Reference to customer.
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, // Reference to product.
  quantity: { type: Number, required: true, min: 1 }, // Ordered units.
  unitPrice: { type: Number, required: true, min: 0 }, // Price captured at order time.
  status: { type: String, enum: ['paid', 'pending', 'cancelled'], default: 'pending' } // Order status.
}, { timestamps: true, versionKey: false }); // createdAt used in reports.
schema.index({ status: 1, createdAt: -1 }); // Common report filter.
module.exports = mongoose.model('Order', schema); // Export.
