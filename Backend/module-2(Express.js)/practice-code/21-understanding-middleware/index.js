// Lesson 21: Understanding Middleware in Express.js
// Run from Backend/: npm run express:lesson:21
// Middleware is a function that runs during the request -> response cycle.
const express = require('express');
const app = express();

// 1) Application-level middleware: runs for every request that reaches it.
function requestDetails(req, res, next) {
  req.receivedAt = new Date().toISOString(); // Add information to the request.
  res.setHeader('X-Learning-Lab', 'middleware-basics'); // Add a response header.
  console.log(`[${req.method}] ${req.originalUrl}`);
  next(); // Pass control to the next middleware or route handler.
}

// 2) Route-level middleware: protects only the route where it is attached.
function requireDemoKey(req, res, next) {
  const suppliedKey = req.get('x-demo-key');
  if (suppliedKey !== 'learn-express') {
    return res.status(401).json({ message: 'Send the x-demo-key header.' });
  }
  next();
}

app.use(requestDetails); // Register global middleware BEFORE the routes.

app.get('/', (req, res) => {
  res.json({ message: 'Public route', receivedAt: req.receivedAt });
});

app.get('/private', requireDemoKey, (req, res) => {
  res.json({ message: 'Route middleware allowed this request.' });
});

// A route that intentionally ends the request without calling next().
app.get('/stop-here', (req, res) => {
  res.status(200).json({ message: 'The response ended here; later handlers do not run.' });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4321;
  app.listen(port, () => console.log(`Middleware lesson: http://localhost:${port}`));
}
module.exports = app;
