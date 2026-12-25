import { Project } from "../models/project.js";
import { Task } from "../models/task.js";

const BACKUP_APPLICATION = "CodeTrack";
const BACKUP_SCHEMA_VERSION = 1;
const MAX_BACKUP_CHARACTERS = 2_000_000;

export class ProjectService {
  constructor(repository) {
    this.repository = repository;
    this.projects = repository.load().map((item) => Project.fromJSON(item));

    if (this.projects.length === 0) {
      this.projects.push(new Project({ name: "My Development Board" }));
      this.persist();
    }
    this.validateProjectCollection(this.projects);
  }

  persist() {
    this.repository.save(this.projects);
  }

  getProjects() {
    return [...this.projects];
  }

  getProject(projectId) {
    return this.projects.find((project) => project.id === projectId) ?? null;
  }

  createProject(name) {
    const cleanName = String(name ?? "").trim();
    const duplicate = this.projects.some(
      (project) => project.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (duplicate) throw new Error("A project with that name already exists.");
    const project = new Project({ name: cleanName });
    this.projects.push(project);
    this.persist();
    return project;
  }

  addTask(projectId, taskData) {
    const project = this.requireProject(projectId);
    const task = new Task(taskData);
    project.addTask(task);
    this.persist();
    return task;
  }

  updateTask(projectId, taskId, changes) {
    const task = this.requireProject(projectId).updateTask(taskId, changes);
    this.persist();
    return task;
  }

  advanceTask(projectId, taskId) {
    const task = this.requireProject(projectId).findTask(taskId);
    if (!task) throw new Error("Task not found.");
    const next = { todo: "in-progress", "in-progress": "done", done: "todo" };
    task.status = next[task.status];
    this.persist();
    return task;
  }

  deleteTask(projectId, taskId) {
    const removed = this.requireProject(projectId).removeTask(taskId);
    if (removed) this.persist();
    return removed;
  }

  exportJSON() {
    return JSON.stringify({
      application: BACKUP_APPLICATION,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      projects: this.projects.map((project) => project.toJSON())
    }, null, 2);
  }

  importJSON(rawText) {
    if (typeof rawText !== "string" || rawText.length > MAX_BACKUP_CHARACTERS) {
      throw new TypeError("Backup must be a text file smaller than 2 MB.");
    }

    let data;
    try {
      data = JSON.parse(rawText);
    } catch {
      throw new TypeError("Backup file contains invalid JSON.");
    }

    if (
      !data ||
      typeof data !== "object" ||
      data.application !== BACKUP_APPLICATION ||
      data.schemaVersion !== BACKUP_SCHEMA_VERSION ||
      !Array.isArray(data.projects) ||
      data.projects.length === 0
    ) {
      throw new TypeError("This file is not a valid CodeTrack backup: unsupported application, schema version, or project data.");
    }

    // Build and validate the complete replacement before touching current data.
    const imported = data.projects.map((item) => Project.fromJSON(item));
    this.validateProjectCollection(imported);
    this.projects = imported;
    this.persist();
    return this.getProjects();
  }

  validateProjectCollection(projects) {
    const projectIds = new Set();
    const projectNames = new Set();
    for (const project of projects) {
      if (projectIds.has(project.id)) throw new TypeError("Backup contains duplicate project IDs.");
      projectIds.add(project.id);

      const normalizedName = project.name.toLocaleLowerCase();
      if (projectNames.has(normalizedName)) {
        throw new TypeError("Backup contains duplicate project names.");
      }
      projectNames.add(normalizedName);
    }
    return true;
  }

  requireProject(projectId) {
    const project = this.getProject(projectId);
    if (!project) throw new Error("The selected project no longer exists.");
    return project;
  }
}
