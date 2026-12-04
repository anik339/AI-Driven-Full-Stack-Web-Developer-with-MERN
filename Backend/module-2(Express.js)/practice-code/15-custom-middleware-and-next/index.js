// Lesson 15: Custom Middleware and next()
// Run: npm run express:lesson:15
// বাংলা: Middleware order, authentication-like headers, next()।
const express = require('express');
const app = express();
app.use((req, res, next) => { // Runs BEFORE route handlers.
  console.log(req.method, req.path);
  res.set('X-Request-Source', 'learning-lab');
  next(); // Without next(), request would not reach the route.
});
app.get('/', (req, res) => res.json({ message: 'Middleware worked!' }));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4315;
  app.listen(port, () => console.log('Lesson 15: http://localhost:' + port));
}
module.exports = app;
