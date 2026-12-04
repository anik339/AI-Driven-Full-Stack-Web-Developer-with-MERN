// Project 04: Team Task Tracking API
// Run at Backend root: npm run express:project:04
const { createApp } = require('./src/app');
const port = Number(process.env.PORT) || 4404;
createApp().listen(port, () => console.log('Project 04 -> http://localhost:' + port));
