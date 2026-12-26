const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { HttpError } = require('../utils/http-error');

// বাংলা: Repository হলো storage layer। API code জানে না কীভাবে file save হয়।
// Writes are serialized and persisted with rename (atomic on typical local filesystems).
// Designed for a single Node.js process, not multiple concurrent server instances.
class TaskRepository {
  constructor(filePath) {
    this.filePath = filePath;
    this.pendingWrite = Promise.resolve();
  }

  async readAll() {
    try {
      const text = await fs.readFile(this.filePath, 'utf8');
      const parsed = JSON.parse(text);
      if (!parsed || !Array.isArray(parsed.tasks)) throw new Error('Invalid data structure.');
      return parsed.tasks;
    } catch (err) {
      if (err.code === 'ENOENT') return [];
      if (err instanceof SyntaxError || err.message === 'Invalid data structure.') {
        throw new HttpError(500, 'DATA_CORRUPTED', 'Task storage data is invalid; check the JSON file.');
      }
      throw err;
    }
  }

  // No two modifications can overwrite each other within this server process.
  async withWriteLock(operation) {
    const work = this.pendingWrite.then(operation);
    this.pendingWrite = work.catch (() => {});
    return work;
  }

  async writeAll(tasks) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    const temporary = `${this.filePath}.${process.pid}.${randomUUID()}.tmp`;
    try {
      await fs.writeFile(temporary, `${JSON.stringify({ version: 1, tasks }, null, 2)}\n`, { flag: 'wx' });
      await fs.rename(temporary, this.filePath);
    } finally {
      await fs.rm(temporary, { force: true }).catch (() => {});
    }
  }

  async list(options) {
    let tasks = await this.readAll();
    if (options.status) tasks = tasks.filter((t) => t.status === options.status);
    if (options.priority) tasks = tasks.filter((t) => t.priority === options.priority);
    if (options.search) {
      const needle = options.search.toLocaleLowerCase();
      tasks = tasks.filter((t) => `${t.title} ${t.description}`.toLocaleLowerCase().includes(needle));
    }
    const priorityOrder = { low: 1, medium: 2, high: 3 };
    tasks.sort((a, b) => {
      const left = options.sortBy === 'priority' ? priorityOrder[a.priority] : a[options.sortBy];
      const right = options.sortBy === 'priority' ? priorityOrder[b.priority] : b[options.sortBy];
      const sign = options.order === 'asc' ? 1 : -1;
      if (left == null && right == null) return a.id.localeCompare(b.id);
      if (left == null) return 1;
      if (right == null) return -1;
      const diff = typeof left === 'number' ? left - right : String(left).localeCompare(String(right));
      return diff === 0 ? a.id.localeCompare(b.id) : sign * diff;
    });
    const total = tasks.length;
    const pageCount = Math.ceil(total / options.limit);
    return { data: tasks.slice((options.page - 1 ) * options.limit, options.page * options.limit),
      meta: {
        total,
        page: options.page,
        limit: options.limit,
        pageCount,
        hasNext: options.page < pageCount,
        hasPrevious: options.page > 1
      } };
  }

  async stats() {
    const tasks = await this.readAll();
    const today = new Date().toISOString().slice(0, 10);
    return {
      total: tasks.length,
      todo: tasks.filter((t) => t.status === 'todo').length,
      in_progress: tasks.filter((t) => t.status === 'in_progress').length,
      done: tasks.filter((t) => t.status === 'done').length,
      overdue: tasks.filter((t) => t.dueDate && t.dueDate < today && t.status !== 'done').length,
      highPriority: tasks.filter((t) => t.priority === 'high').length
    };
  }

  async findById(id) {
    const tasks = await this.readAll();
    return tasks.find((task) => task.id === id) ?? null;
  }

  async create(fields) {
    return this.withWriteLock(async () => {
      const tasks = await this.readAll();
      const now = new Date().toISOString();
      const task = { id: randomUUID(), title: fields.title, description: fields.description ?? '',
        status: fields.status ?? 'todo', priority: fields.priority ?? 'medium',
        dueDate: fields.dueDate ?? null, createdAt: now, updatedAt: now };
      tasks.push(task);
      await this.writeAll(tasks);
      return task;
    });
  }

  async update(id, fields) {
    return this.withWriteLock(async () => {
      const tasks = await this.readAll();
      const index = tasks.findIndex((task) => task.id === id);
      if (index < 0) return null;
      const updated = { ...tasks[index], ...fields, updatedAt: new Date().toISOString() };
      tasks[index] = updated;
      await this.writeAll(tasks);
      return updated;
    });
  }

  async remove(id) {
    return this.withWriteLock(async () => {
      const tasks = await this.readAll();
      const index = tasks.findIndex((task) => task.id === id);
      if (index < 0) return false;
      tasks.splice(index, 1);
      await this.writeAll(tasks);
      return true;
    });
  }
}
module.exports = { TaskRepository };
