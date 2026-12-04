// Project 01: Customer Support & Ticket Desk
// Run at Backend root: npm run express:project:01
const { createApp } = require('./src/app');
const port = Number(process.env.PORT) || 4401;
createApp().listen(port, () => console.log('Project 01 -> http://localhost:' + port));
