// Express routes using the official MongoDB Node.js Driver.
const express = require('express'); // HTTP framework.
const { ObjectId } = require('mongodb'); // Convert route IDs to MongoDB ObjectId.

function createApp(db) { // Inject the database to keep routes testable.
  const app = express(); // Create the Express application.
  app.use(express.json({ limit: '20kb' })); // Parse JSON and cap request size.
  const students = db.collection('students'); // Get the students collection.

  app.get('/api/students', async (req, res, next) => { // List and filter students.
    try {
      const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1); // Safe page number.
      const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 10, 1), 50); // Cap page size.
      const filter = {}; // Build an allowlisted filter.
      if (typeof req.query.department === 'string') filter.department = req.query.department; // Exact department filter.
      if (typeof req.query.active === 'string') filter.active = req.query.active === 'true'; // Boolean filter.
      const [data, total] = await Promise.all([ // Fetch data and count together.
        students.find(filter, { projection: { name: 1, email: 1, department: 1, age: 1, active: 1 } })
        .sort({ name: 1, _id: 1 }).skip((page - 1 ) * limit).limit(limit).toArray(), // Project, sort and paginate.
        students.countDocuments(filter) // Count matching documents.
      ]);
      res.json({ data, pagination: { page, limit, total, pages: Math.ceil(total / limit) } }); // Return result metadata.
    } catch (error) {
      next(error);
    } // Forward unexpected errors.
  });

  app.get('/api/students/:id', async (req, res, next) => { // Read one student.
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ message: 'Invalid student id' }); // Validate ObjectId.
      const student = await students.findOne({ _id: new ObjectId(req.params.id) }); // Query by ObjectId.
      if (!student) return res.status(404).json({ message: 'Student not found' }); // Handle missing record.
      res.json({ data: student }); // Return the document.
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/students', async (req, res, next) => { // Insert a student.
    try {
      const { name, email, department, age } = req.body || {}; // Pick only supported fields.
      if (![name, email, department].every((v) => typeof v === 'string' && v.trim())) return res.status(400).json({ message: 'name, email and department are required' }); // Basic validation.
      const doc = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        department: department.trim(),
        age: Number(age) || null,
        active: true,
        createdAt: new Date()
      }; // Normalize document.
      const result = await students.insertOne(doc); // Insert into MongoDB.
      res.status(201).json({ data: { ...doc, _id: result.insertedId } }); // Return created document.
    } catch (error) {
      if (error.code === 11000) return res.status(409).json({ message: 'Email already exists' }); // Unique email conflict.
      next(error);
    }
  });

  app.patch('/api/students/:id', async (req, res, next) => { // Update allowed fields only.
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ message: 'Invalid student id' }); // Validate ID.
      const allowed = ['name', 'department', 'age', 'active']; // Do not allow arbitrary field updates.
      const set = Object.fromEntries(Object.entries(req.body || {}).filter(([key]) => allowed.includes(key))); // Allowlist fields.
      if (!Object.keys(set).length) return res.status(400).json({ message: 'No valid fields supplied' }); // Reject empty update.
      const result = await students.findOneAndUpdate({ _id: new ObjectId(req.params.id) }, { $set: { ...set, updatedAt: new Date() } }, { returnDocument: 'after' }); // Update document.
      if (!result) return res.status(404).json({ message: 'Student not found' }); // Handle missing record.
      res.json({ data: result }); // Return updated document.
    } catch (error) {
      next(error);
    }
  });

  app.delete('/api/students/:id', async (req, res, next) => { // Delete one student.
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ message: 'Invalid student id' }); // Validate ID.
      const result = await students.deleteOne({ _id: new ObjectId(req.params.id) }); // Delete matching document.
      if (!result.deletedCount) return res.status(404).json({ message: 'Student not found' }); // Handle missing record.
      res.status(204).send(); // Successful deletion.
    } catch (error) {
      next(error);
    }
  });

  app.use((error, req, res, next) => { // Central error handler.
    console.error(error); // Log details privately.
    res.status(500).json({ message: 'Internal server error' }); // Avoid leaking internals.
  });
  return app;
}
module.exports = { createApp };
