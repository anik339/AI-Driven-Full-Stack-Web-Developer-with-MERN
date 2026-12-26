const fs = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const { dataFile } = require('../src/config');
const { TaskRepository } = require('../src/repositories/task-repository');

// বাংলা: npm run seed চালালে sample task যোগ হবে। পুরোনো task delete করে না।
// Run on a stopped server. Never use this script to reset someone else's data.
async function seed() {
  const existing = await fs.access(dataFile).then(() => true).catch (() => false);
  if (existing && process.argv.includes('--reset')) {
    console.error('Refusing destructive --reset. Delete your local data file manually if needed.');
    process.exitCode = 1;
    return;
  }
  const repository = new TaskRepository(dataFile);
  const tasks = await repository.readAll();
  if (tasks.length) {
    console.log(`Already found ${tasks.length} tasks. No changes made.`);
    return;
  }
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const future = new Date(Date.now() + 86400000 * 5).toISOString().slice(0, 10);
  const now = new Date().toISOString();
  const rows = [
    {
      title: 'Plan the Express API routes',
      description: 'Write endpoint names and HTTP methods.',
      status: 'done',
      priority: 'high',
      dueDate: tomorrow
    },
    {
      title: 'Build task validation middleware',
      description: 'Reject invalid title, status and dueDate.',
      status: 'in_progress',
      priority: 'high',
      dueDate: tomorrow
    },
    {
      title: 'Test the API with Postman',
      description: 'Create, list, patch and delete tasks.',
      status: 'todo',
      priority: 'medium',
      dueDate: future
    },
    {
      title: 'Write a helpful README',
      description: 'Explain installation, commands and API examples.',
      status: 'todo',
      priority: 'low',
      dueDate: null
    }
  ].map((x) => ( { id: randomUUID(), ...x, createdAt: now, updatedAt: now }));
  await repository.writeAll(rows);
  console.log(`Seeded ${rows.length} demo tasks in ${dataFile}`);
}
seed().catch ((err) => {
  console.error(err);
  process.exitCode = 1;
});
