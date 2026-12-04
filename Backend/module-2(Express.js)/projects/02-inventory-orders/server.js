// Project 02: Inventory & Order Service
// Run at Backend root: npm run express:project:02
const { createApp } = require('./src/app');
const port = Number(process.env.PORT) || 4402;
createApp().listen(port, () => console.log('Project 02 -> http://localhost:' + port));
