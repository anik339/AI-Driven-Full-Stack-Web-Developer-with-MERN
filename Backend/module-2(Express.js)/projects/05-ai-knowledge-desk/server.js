// Project 05: Knowledge Base + AI Gateway Pattern
// Run at Backend root: npm run express:project:05
const { createApp } = require('./src/app');
const port = Number(process.env.PORT) || 4405;
createApp().listen(port, () => console.log('Project 05 -> http://localhost:' + port));
