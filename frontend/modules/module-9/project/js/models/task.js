import { PRIORITIES, STATUSES } from "../constants.js";
import { createId } from "../ids.js";

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function validateTimestamp(value, label) {
  if (typeof value !== "string" || !value.trim() || Number.isNaN(Date.parse(value))) {
    throw new TypeError(`${label} must be a valid date-time string.`);
  }
  return value;
}

export class Task {
  #title;
  #description;
  #priority;
  #status;
  #dueDate;

  constructor({
    id = createId(),
    title,
    description = "",
    priority = "medium",
    status = "todo",
    dueDate = "",
    createdAt = new Date().toISOString(),
    updatedAt = createdAt
  } = {}) {
    if (typeof id !== "string" || !id.trim()) {
      throw new TypeError("Task ID must be a non-empty string.");
    }
    this.id = id.trim();
    this.#title = Task.validateTitle(title);
    this.#description = Task.validateDescription(description);
    this.#priority = Task.validatePriority(priority);
    this.#status = Task.validateStatus(status);
    this.#dueDate = Task.validateDueDate(dueDate);
    this.createdAt = validateTimestamp(createdAt, "Task createdAt");
    this.updatedAt = validateTimestamp(updatedAt, "Task updatedAt");
  }

  static validateTitle(value) {
    const title = String(value ?? "").trim();
    if (!title) throw new TypeError("Please enter a task title.");
    if (title.length > 90) throw new RangeError("Task titles must be 90 characters or fewer.");
    return title;
  }

  static validateDescription(value) {
    const description = String(value ?? "").trim();
    if (description.length > 300) {
      throw new RangeError("Task descriptions must be 300 characters or fewer.");
    }
    return description;
  }

  static validatePriority(value) {
    if (!PRIORITIES.includes(value)) throw new TypeError("Choose a valid priority.");
    return value;
  }

  static validateStatus(value) {
    if (!STATUSES.includes(value)) throw new TypeError("Choose a valid task status.");
    return value;
  }

  static validateDueDate(value) {
    const dueDate = String(value ?? "").trim();
    if (!dueDate) return "";
    if (!ISO_DATE_PATTERN.test(dueDate)) {
      throw new TypeError("Due date must use the YYYY-MM-DD format.");
    }
    const parsed = new Date(`${dueDate}T00:00:00.000Z`);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== dueDate) {
      throw new TypeError("Enter a real calendar date.");
    }
    return dueDate;
  }

  get title() {
    return this.#title;
  }
  set title(value) {
    this.#title = Task.validateTitle(value);
    this.touch();
  }

  get description() {
    return this.#description;
  }
  set description(value) {
    this.#description = Task.validateDescription(value);
    this.touch();
  }

  get priority() {
    return this.#priority;
  }
  set priority(value) {
    this.#priority = Task.validatePriority(value);
    this.touch();
  }

  get status() {
    return this.#status;
  }
  set status(value) {
    this.#status = Task.validateStatus(value);
    this.touch();
  }

  get dueDate() {
    return this.#dueDate;
  }
  set dueDate(value) {
    this.#dueDate = Task.validateDueDate(value);
    this.touch();
  }

  get isOverdue() {
    if (!this.#dueDate || this.#status === "done") return false;
    return new Date(`${this.#dueDate}T23:59:59`) < new Date();
  }

  touch() {
    this.updatedAt = new Date().toISOString();
  }

  update(changes) {
    if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
      throw new TypeError("Task updates must be an object.");
    }

    // Validate all proposed values before mutating the task (atomic update).
    const next = {
      title: Object.hasOwn(changes, "title") ? Task.validateTitle(changes.title) : this.#title,
      description: Object.hasOwn(changes, "description")
      ? Task.validateDescription(changes.description) : this.#description,
      priority: Object.hasOwn(changes, "priority")
      ? Task.validatePriority(changes.priority) : this.#priority,
      status: Object.hasOwn(changes, "status") ? Task.validateStatus(changes.status) : this.#status,
      dueDate: Object.hasOwn(changes, "dueDate")
      ? Task.validateDueDate(changes.dueDate) : this.#dueDate
    };

    this.#title = next.title;
    this.#description = next.description;
    this.#priority = next.priority;
    this.#status = next.status;
    this.#dueDate = next.dueDate;
    this.touch();
    return this;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.#title,
      description: this.#description,
      priority: this.#priority,
      status: this.#status,
      dueDate: this.#dueDate,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  static fromJSON(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new TypeError("Task backup entry must be an object.");
    }
    return new Task(data);
  }
}
