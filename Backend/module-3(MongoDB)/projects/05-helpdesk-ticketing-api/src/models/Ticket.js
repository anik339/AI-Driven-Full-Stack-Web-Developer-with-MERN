// Ticket model referencing a customer document.
const mongoose = require('mongoose'); // ODM.
const schema = new mongoose.Schema({
  ticketNo: { type: String, required: true, unique: true }, // Human-readable ticket number.
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, // Customer reference.
  subject: { type: String, required: true, trim: true, maxlength: 160 }, // Ticket subject.
  description: { type: String, required: true, maxlength: 5000 }, // Problem details.
  status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open' }, // Workflow status.
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' } // Ticket priority.
}, { timestamps: true, versionKey: false }); // createdAt and updatedAt.
schema.index({ status: 1, priority: 1, createdAt: -1 }); // Queue filter and sorting.
schema.index({ customerId: 1, createdAt: -1 }); // Customer ticket history.
module.exports = mongoose.model('Ticket', schema); // Export.
