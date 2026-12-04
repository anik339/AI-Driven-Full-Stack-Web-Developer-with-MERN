// Project 03: Appointment Booking Service
// Run at Backend root: npm run express:project:03
const { createApp } = require('./src/app');
const port = Number(process.env.PORT) || 4403;
createApp().listen(port, () => console.log('Project 03 -> http://localhost:' + port));
