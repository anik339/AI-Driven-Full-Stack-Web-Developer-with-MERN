// Blog post model with embedded comments.
const mongoose = require('mongoose'); // Mongoose ODM.

const commentSchema = new mongoose.Schema({ // Embedded comment structure.
  author: { type: String, required: true, trim: true, maxlength: 60 }, // Comment author label.
  body: { type: String, required: true, trim: true, maxlength: 1000 }, // Comment content.
  createdAt: { type: Date, default: Date.now } // Comment timestamp.
}, { _id: true }); // Each embedded comment receives its own ObjectId.

const postSchema = new mongoose.Schema({ // Main post document.
  title: { type: String, required: true, trim: true, maxlength: 160 }, // Post title.
  body: { type: String, required: true, minlength: 20 }, // Article body.
  author: { type: String, required: true, trim: true }, // Author display name.
  tags: [{ type: String, trim: true, lowercase: true }], // Tag array.
  published: { type: Boolean, default: true }, // Publication state.
  comments: { type: [commentSchema], default: [] } // Embed small comments in the post.
}, { timestamps: true, versionKey: false }); // Add createdAt and updatedAt.

postSchema.index({ title: 'text', body: 'text', tags: 'text' }); // Full-text search index.
postSchema.index({ published: 1, createdAt: -1 }); // Common feed query index.
module.exports = mongoose.model('Post', postSchema); // Export model.
