// Seed sample blog posts and embedded comments.
require('dotenv').config(); // Load MongoDB URI.
const mongoose = require('mongoose'); // ODM.
const Post = require('./src/models/Post'); // Post model.
async function seed() { // Seed routine.
  await mongoose.connect(process.env.MONGODB_URI); // Connect.
  await Post.deleteMany({}); // Reset only this project's posts.
  await Post.insertMany([
    {
      title: 'Getting Started with MongoDB',
      body: 'MongoDB stores data as flexible BSON documents inside collections. Start by learning documents, queries, indexes, and aggregation pipelines.',
      author: 'Nayeem',
      tags: ['mongodb', 'database', 'beginner'],
      comments: [{ author: 'Nadia', body: 'A helpful introduction.' }]
    },
    {
      title: 'Express API Design Basics',
      body: 'A clean Express API separates routes, controllers, validation, services, and data access. Consistent response shapes make an API easier to maintain.',
      author: 'Mina',
      tags: ['express', 'backend', 'api']
    },
    {
      title: 'Why Database Indexes Matter',
      body: 'Indexes can make reads faster when they match common filters and sort patterns. Every index also has storage and write costs.',
      author: 'Rafi',
      tags: ['mongodb', 'performance', 'database']
    }
  ]); // Insert examples.
  console.log('Blog sample posts:', await Post.countDocuments({})); // Confirm.
}
seed().catch ((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect()); // Close DB.
