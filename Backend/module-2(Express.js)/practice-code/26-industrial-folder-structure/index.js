// Lesson 26: An industry-inspired Express folder structure
// Run from Backend/: npm run express:lesson:26
// This file is intentionally small: server startup belongs here, app setup elsewhere.
const app = require('./src/app');

if (require.main === module) {
  const port = Number(process.env.PORT) || 4326;
  app.listen(port, () => console.log(`Folder structure lesson: http://localhost:${port}`));
}
module.exports = app;
