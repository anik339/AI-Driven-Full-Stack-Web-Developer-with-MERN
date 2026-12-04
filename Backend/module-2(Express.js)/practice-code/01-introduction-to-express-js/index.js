// Lesson 01: Introduction to Express.js
// Run: npm run express:lesson:01
// বাংলা: Express কী, Node HTTP Server থেকে পার্থক্য, response পাঠানো।
const express = require('express'); // Express framework import
const app = express(); // Application তৈরি
app.get('/', (req, res) => { // GET / route
  res.json({ message: 'Hello Express!', framework: 'Express.js' }); // JSON response
});

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4301;
  app.listen(port, () => console.log('Lesson 01: http://localhost:' + port));
}
module.exports = app;
