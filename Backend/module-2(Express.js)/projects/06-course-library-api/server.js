// Entry point: load configuration, create the app, and start listening.
const config = require('./src/config/env');
const { createApp } = require('./src/app');

const app = createApp();
const server = app.listen(config.port, '127.0.0.1', () => {
  const address = server.address();
  console.log('Course Library API is running.');
  console.log(`Dashboard client: open the frontend project with Live Server.`);
  console.log(`API health: http://127.0.0.1:${address.port}/api/health`);
  console.log(`Courses:     http://127.0.0.1:${address.port}/api/courses`);
  console.log('Stop the server with Ctrl + C.');
});

// Graceful shutdown lets Node finish active requests before exiting.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => process.exit(0)));
}
