const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { TaskRepository } = require('../src/repositories/task-repository');
const { parseListQuery } = require('../src/utils/validation');

async function withRepo(fn) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'taskflow-unit-'));
  const file = path.join(dir, 'storage.json');
  try {
    await fn(new TaskRepository(file), file);
  }
  finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
}

test('repository: empty file means empty tasks', async () => withRepo(async (repo) => {
  assert.equal((await repo.readAll()).length, 0);
  assert.equal((await repo.stats()).total, 0);
}));
test('repository: create, get, update, remove', async () => withRepo(async (repo) => {
  const created = await repo.create({ title: 'Write documentation', priority: 'high' });
  assert.equal(created.status, 'todo');
  assert.equal(created.priority, 'high');
  assert.equal((await repo.findById(created.id)).title, 'Write documentation');
  const updated = await repo.update(created.id, { status: 'done' });
  assert.equal(updated.status, 'done');
  assert.equal(await repo.remove(created.id), true);
  assert.equal(await repo.remove(created.id), false);
}));
test('repository: persists across new repository objects', async () => withRepo(async (repo, file) => {
  await repo.create({ title: 'Persistent task' });
  const recreated = new TaskRepository(file);
  assert.equal((await recreated.readAll())[0].title, 'Persistent task');
}));
test('repository: concurrent writes never lose tasks in one process', async () => withRepo(async (repo) => {
  await Promise.all(Array.from({ length: 30 }, (_, i) => repo.create({ title: `Task number ${i}` })));
  assert.equal((await repo.readAll()).length, 30);
}));
test('repository: filter, search, sort and pagination', async () => withRepo(async (repo) => {
  await repo.create({ title: 'Clean workspace', priority: 'low' });
  await repo.create({ title: 'Build REST API', priority: 'high', status: 'in_progress' });
  await repo.create({ title: 'Test Express API', priority: 'high', status: 'done' });
  const first = await repo.list(parseListQuery({ limit: '1', priority: 'high', sortBy: 'title', order: 'asc' }));
  assert.equal(first.meta.total, 2);
  assert.equal(first.meta.pageCount, 2);
  assert.equal(first.data[0].title, 'Build REST API');
  const search = await repo.list(parseListQuery({ search: 'express', status: 'done' }));
  assert.equal(search.data.length, 1);
}));
test('repository: statistics include overdue', async () => withRepo(async (repo) => {
  await repo.create({ title: 'Overdue task', dueDate: '2020-01-01', priority: 'high' });
  await repo.create({ title: 'Completed task', dueDate: '2020-01-01', status: 'done' });
  const stats = await repo.stats();
  assert.equal(stats.total, 2);
  assert.equal(stats.overdue, 1);
  assert.equal(stats.done, 1);
}));
test('repository: malformed stored JSON is detected', async () => withRepo(async (repo, file) => {
  await fs.writeFile(file, '{broken');
  await assert.rejects(repo.readAll(), { code: 'DATA_CORRUPTED' });
}));
