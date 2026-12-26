import { createApp } from './app.js';

const port = Number(process.env.LAB_PORT || 4709);
// Loopback only: this is an unauthenticated learning application.
createApp().listen(port, '127.0.0.1', () => {
  console.log('REST ES6 lab: http://127.0.0.1:' + port);
});
