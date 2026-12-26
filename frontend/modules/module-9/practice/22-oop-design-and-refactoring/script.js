// OOP separation — model ও repository-র আলাদা দায়িত্ব দেখুন।
const output = document.querySelector("#output");
const lines = [];
const show = (label, value) => lines.push(`${label}: ${value}`);

class Task {
  constructor(title) {
    if (typeof title !== "string" || !title.trim()) {
      throw new TypeError("A task title is required.");
    }
    this.title = title.trim();
    this.completed = false;
  }

  complete() {
    this.completed = true;
  }
}

// Keep the task collection separate from individual task behaviour.
class TaskRepository {
  #tasks = [];

  add(task) {
    this.#tasks.push(task);
  }

  getAll() {
    return [...this.#tasks];
  }
}

class TaskService {
  constructor(repository) {
    this.repository = repository;
  }

  create(title) {
    const task = new Task(title);
    this.repository.add(task);
    return task;
  }
}

const repository = new TaskRepository();
const service = new TaskService(repository);
service.create("Practise OOP responsibilities");
show("Repository task count", repository.getAll().length);
show("First task", repository.getAll()[0].title);
output.textContent = lines.join("\n");
console.log(lines.join("\n"));
