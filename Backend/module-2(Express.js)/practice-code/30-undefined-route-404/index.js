// Lesson 30: Undefined Route / 404 Handling
// Run from Backend/: npm run express:lesson:30
const express = require('express');
const app = express();

app.get('/', (_req, res) => res.json({ message: 'Welcome to the API.' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// Register the fallback AFTER all valid routes.
// app.use() without a path catches any method/path not handled above.
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `No route matches ${req.method} ${req.originalUrl}`
  });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4330;
  app.listen(port, () => console.log(`404 lesson: http://localhost:${port}`));
}
module.exports = app;
