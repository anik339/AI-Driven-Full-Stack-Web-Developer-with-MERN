// Helpdesk API with multi-document transactions.
const express = require('express'); // Express.
const mongoose = require('mongoose'); // Mongoose sessions and ObjectId validation.
const Customer = require('./models/Customer'); // Customer collection.
const Ticket = require('./models/Ticket'); // Ticket collection.
const Activity = require('./models/Activity'); // Activity collection.

const app = express(); // Create app.
app.use(express.json({ limit: '20kb' })); // Parse JSON bodies.

app.get('/api/customers', async (req, res, next) => { // List customers.
  try {
    const data = await Customer.find({}).select('name email').sort({ name: 1 }).lean();
    res.json({ data });
  }
  catch (error) {
    next(error);
  }
});

app.get('/api/tickets', async (req, res, next) => { // List tickets and populate customer.
  try {
    const filter = {}; // Safe filter object.
    if (['open', 'in_progress', 'resolved', 'closed'].includes(req.query.status)) filter.status = req.query.status; // Allowlisted status.
    const data = await Ticket.find(filter).populate('customerId', 'name email').sort({ createdAt: -1 }).limit(100).lean(); // Join customer details.
    res.json({ data }); // Return tickets.
  } catch (error) {
    next(error);
  }
});

app.get('/api/tickets/:id', async (req, res, next) => { // Get ticket and activity history.
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ticket id' }); // Validate ObjectId.
    const ticket = await Ticket.findById(req.params.id).populate('customerId', 'name email').lean(); // Load ticket/customer.
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' }); // Missing ticket.
    const activity = await Activity.find({ ticketId: ticket._id }).sort({ createdAt: 1 }).lean(); // Load chronological events.
    res.json({ data: { ticket, activity } }); // Return combined view.
  } catch (error) {
    next(error);
  }
});

app.post('/api/tickets', async (req, res, next) => { // Create ticket and activity as one transaction.
  const session = await mongoose.startSession(); // Start MongoDB session.
  try {
    const { customerId, subject, description, priority = 'medium' } = req.body || {}; // Extract allowed fields.
    if (!mongoose.isValidObjectId(customerId)) return res.status(400).json({ message: 'Valid customerId is required' }); // Validate reference.
    if (!['low', 'medium', 'high'].includes(priority)) return res.status(400).json({ message: 'Invalid priority' }); // Validate enum early.
    let createdTicket; // Keep result outside transaction callback.
    await session.withTransaction(async () => { // All writes commit or roll back together.
      const customer = await Customer.findById(customerId).session(session); // Confirm customer exists inside session.
      if (!customer) {
        const error = new Error('Customer not found');
        error.status = 404;
        throw error;
      } // Abort if invalid reference.
      const ticketNo = `T-${Date.now()}-${Math.floor(Math.random() * 1000)}`; // Generate demo ticket number.
      const [ticket] = await Ticket.create([{ ticketNo, customerId, subject, description, priority }], { session }); // Insert ticket in transaction.
      await Activity.create([{ ticketId: ticket._id, action: 'ticket_created', details: 'Ticket was created', toStatus: 'open' }], { session }); // Insert audit event in same transaction.
      createdTicket = ticket; // Save transaction result.
    });
    res.status(201).json({ data: createdTicket }); // Return committed ticket.
  } catch (error) {
    next(error);
  } // Transaction aborts automatically on thrown error.
  finally {
    await session.endSession();
  } // Always close session.
});

app.patch('/api/tickets/:id/status', async (req, res, next) => { // Change status and record activity atomically.
  const session = await mongoose.startSession(); // Start session.
  try {
    const allowed = ['open', 'in_progress', 'resolved', 'closed']; // Supported workflow states.
    const { status } = req.body || {}; // Requested new state.
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' }); // Validate.
    let updatedTicket; // Store result.
    await session.withTransaction(async () => { // Keep ticket update and audit record together.
      const ticket = await Ticket.findById(req.params.id).session(session); // Load current ticket.
      if (!ticket) {
        const error = new Error('Ticket not found');
        error.status = 404;
        throw error;
      } // Abort when missing.
      const previous = ticket.status; // Preserve previous status.
      ticket.status = status; // Change status.
      await ticket.save({ session }); // Persist status in transaction.
      await Activity.create([{
          ticketId: ticket._id,
          action: 'status_changed',
          details: `Status changed from ${previous} to ${status}`,
          fromStatus: previous,
          toStatus: status
        }], { session }); // Write audit event.
      updatedTicket = ticket; // Store result.
    });
    res.json({ data: updatedTicket }); // Return committed ticket.
  } catch (error) {
    next(error);
  }
  finally {
    await session.endSession();
  } // Release session.
});

app.use((error, req, res, next) => { // Central error handler.
  if (error.status) return res.status(error.status).json({ message: error.message }); // Known application errors.
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: error.message }); // Invalid data.
  console.error(error);
  res.status(500).json({ message: 'Internal server error' }); // Generic error.
});
module.exports = app;
