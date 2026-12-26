// Blog API routes.
const express = require('express'); // Express.
const Post = require('./models/Post'); // Blog post model.
const app = express(); // Create application.
app.use(express.json({ limit: '30kb' })); // Parse JSON.

app.get('/api/posts/search', async (req, res, next) => { // Full-text search endpoint.
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''; // Read search phrase.
    if (!q) return res.status(400).json({ message: 'q query parameter is required' }); // Require search text.
    const data = await Post.find({ $text: { $search: q }, published: true }, { score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' } }).limit(20).lean(); // Rank matching posts by text score.
    res.json({ data, count: data.length }); // Return ranked results.
  } catch (error) {
    next(error);
  }
});

app.get('/api/posts', async (req, res, next) => { // List recent posts.
  try {
    const data = await Post.find({ published: true }).select('title author tags createdAt comments').sort({ createdAt: -1 }).limit(30).lean(); // Feed projection.
    res.json({ data }); // Return posts.
  } catch (error) {
    next(error);
  }
});

app.get('/api/posts/:id', async (req, res, next) => { // Get one post.
  try {
    const post = await Post.findOne({ _id: req.params.id, published: true }).lean(); // Find published post.
    if (!post) return res.status(404).json({ message: 'Post not found' }); // Missing post.
    res.json({ data: post }); // Return post with embedded comments.
  } catch (error) {
    next(error);
  }
});

app.post('/api/posts', async (req, res, next) => { // Create a post.
  try {
    const { title, body, author, tags = [] } = req.body || {}; // Extract allowed fields.
    const post = await Post.create({ title, body, author, tags }); // Validate and persist.
    res.status(201).json({ data: post }); // Return created post.
  } catch (error) {
    next(error);
  }
});

app.post('/api/posts/:id/comments', async (req, res, next) => { // Add a comment to embedded array.
  try {
    const { author, body } = req.body || {}; // Read comment fields.
    if (![author, body].every((v) => typeof v === 'string' && v.trim())) return res.status(400).json({ message: 'author and body are required' }); // Basic validation.
    const post = await Post.findByIdAndUpdate(req.params.id, { $push: { comments: { author, body } } }, { new: true, runValidators: true }); // Atomic array append.
    if (!post) return res.status(404).json({ message: 'Post not found' }); // Missing post.
    res.status(201).json({ data: post.comments[post.comments.length - 1] }); // Return appended comment.
  } catch (error) {
    next(error);
  }
});

app.get('/api/reports/tags', async (req, res, next) => { // Report most-used tags.
  try {
    const data = await Post.aggregate([ // Aggregation pipeline.
      { $match: { published: true } }, // Only published posts.
      { $unwind: '$tags' }, // One pipeline document per tag.
      { $group: { _id: '$tags', postCount: { $sum: 1 } } }, // Count posts per tag.
      { $sort: { postCount: -1, _id: 1 } }, // Most used tag first.
      { $limit: 20 } // Keep report compact.
    ]);
    res.json({ data }); // Return report.
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => { // Central error handler.
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: error.message }); // Bad input.
  console.error(error);
  res.status(500).json({ message: 'Internal server error' }); // Safe error response.
});
module.exports = app;
