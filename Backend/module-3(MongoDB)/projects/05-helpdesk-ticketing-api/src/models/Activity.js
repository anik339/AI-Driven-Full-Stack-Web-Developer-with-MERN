// Immutable activity record for ticket history.
const mongoose = require('mongoose'); // ODM.
const schema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true }, // Related ticket.
  action: { type: String, required: true, enum: ['ticket_created', 'status_changed'] }, // Event type.
  details: { type: String, required: true, maxlength: 300 }, // Human-readable event note.
  fromStatus: { type: String }, // Previous status for status changes.
  toStatus: { type: String } // New status for status changes.
}, { timestamps: true, versionKey: false }); // Event timestamp.
schema.index({ ticketId: 1, createdAt: 1 }); // Fetch chronological ticket history.
module.exports = mongoose.model('Activity', schema); // Export model.
