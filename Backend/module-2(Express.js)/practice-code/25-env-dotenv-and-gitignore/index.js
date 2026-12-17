// Lesson 25: .gitignore, .env and dotenv
// Run from Backend/: npm run express:lesson:25
const express = require('express');
const path = require('node:path');
const dotenv = require('dotenv');

// Use an explicit path so this lesson works even when started from Backend/.
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
app.get('/config-demo', (_req, res) => {
  res.json({
    appName: process.env.APP_NAME || 'Express Environment Lesson',
    environment: process.env.NODE_ENV || 'development',
    portFromEnvironment: process.env.PORT || '4325 (lesson default)',
    hasDatabaseUrl: Boolean(process.env.DATABASE_URL)
  });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4325;
  app.listen(port, () => console.log(`dotenv lesson: http://localhost:${port}`));
}
module.exports = app;
