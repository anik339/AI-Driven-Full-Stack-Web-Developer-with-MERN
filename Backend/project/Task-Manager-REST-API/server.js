const config = require('./src/config');
const { TaskRepository } = require('./src/repositories/task-repository');
const { createApp } = require('./src/app');

const repository = new TaskRepository(config.dataFile);
const app = createApp(repository);
const server = app.listen(config.port, '127.0.0.1', () => {
  const port = server.address().port;
  console.log('===============================================');
  console.log(' TaskFlow — Node.js + Express.js REST API');
  console.log(` Dashboard: http://localhost:${port}`);
  console.log(` Health API: http://localhost:${port}/api/health`);
  console.log(` Tasks API:  http://localhost:${port}/api/tasks`);
  console.log(' Stop: Ctrl + C');
  console.log('===============================================');
});

// Graceful shutdown avoids interrupting the HTTP server abruptly.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => process.exit(0)));
}
