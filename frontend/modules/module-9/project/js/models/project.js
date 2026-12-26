// Project model — task collection ও project data rules এই class-এ।
import { createId } from "../ids.js";
import { Task } from "./task.js";

function validateTimestamp(value) {
  if (typeof value !== "string" || !value.trim() || Number.isNaN(Date.parse(value))) {
    throw new TypeError("Project createdAt must be a valid date-time string.");
  }
  return value;
}

export class Project {
  #name;
  #tasks;

  constructor({ id = createId(), name, tasks = [], createdAt = new Date().toISOString() } = {}) {
    const cleanName = String(name ?? "").trim();
    if (!cleanName) throw new TypeError("Project name is required.");
    if (cleanName.length > 48) throw new RangeError("Project names must be 48 characters or fewer.");
    if (typeof id !== "string" || !id.trim()) {
      throw new TypeError("Project ID must be a non-empty string.");
    }
    if (!Array.isArray(tasks)) throw new TypeError("Project tasks must be an array.");

    const taskInstances = tasks.map((task) => task instanceof Task ? task : Task.fromJSON(task));
    const taskIds = taskInstances.map((task) => task.id);
    if (new Set(taskIds).size !== taskIds.length) {
      throw new TypeError("A project backup cannot contain duplicate task IDs.");
    }

    this.id = id.trim();
    this.#name = cleanName;
    this.#tasks = taskInstances;
    this.createdAt = validateTimestamp(createdAt);
  }

  get name() {
    return this.#name;
  }
  get tasks() {
    return [...this.#tasks];
  }

  rename(name) {
    const cleanName = String(name ?? "").trim();
    if (!cleanName || cleanName.length > 48) {
      throw new TypeError("Enter a project name of 1–48 characters.");
    }
    this.#name = cleanName;
  }

  // Add tasks through the model; keep collection rules in a single place.
  addTask(task) {
    if (!(task instanceof Task)) throw new TypeError("Project.addTask expects a Task instance.");
    if (this.findTask(task.id)) throw new Error("A task with this ID already exists in the project.");
    this.#tasks.unshift(task);
    return task;
  }

  findTask(taskId) {
    return this.#tasks.find((task) => task.id === taskId) ?? null;
  }

  updateTask(taskId, changes) {
    const task = this.findTask(taskId);
    if (!task) throw new Error("Task not found in this project.");
    task.update(changes);
    return task;
  }

  removeTask(taskId) {
    const previousLength = this.#tasks.length;
    this.#tasks = this.#tasks.filter((task) => task.id !== taskId);
    return this.#tasks.length !== previousLength;
  }

  get summary() {
    return this.#tasks.reduce((result, task) => {
      result.total += 1;
      result[task.status] += 1;
      if (task.isOverdue) result.overdue += 1;
      return result;
    }, { total: 0, todo: 0, "in-progress": 0, done: 0, overdue: 0 });
  }

  // Plain data is needed for storage and backup; class methods are not serialized.
  toJSON() {
    return {
      id: this.id,
      name: this.#name,
      tasks: this.#tasks.map((task) => task.toJSON()),
      createdAt: this.createdAt
    };
  }

  static fromJSON(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new TypeError("Project backup entry must be an object.");
    }
    return new Project(data);
  }
}
