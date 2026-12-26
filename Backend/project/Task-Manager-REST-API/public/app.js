'use strict';
// বাংলা: Browser UI fetch() দিয়ে Express REST API-র সাথে কথা বলে।
// IMPORTANT: Do not insert user-controlled strings through innerHTML. Use textContent.
const state = {
  status: '',
  priority: '',
  search: '',
  sortBy: 'createdAt',
  order: 'desc',
  page: 1,
  limit: 10,
  editingId: null,
  meta: null,
  tasks: []
};
const $ = (selector) => document.querySelector(selector);
const listNode = $('#task-list');
const dialog = $('#task-dialog');
const form = $('#task-form');
let searchTimer;
let toastTimer;

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) }
  });
  if (response.status === 204) return null;
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(`Unexpected server response (${response.status}).`);
  }
  if (!response.ok) throw new Error(body.error?.message || `HTTP ${response.status}`);
  return body;
}

function toast(message, isError = false) {
  const node = $('#toast');
  node.textContent = message;
  node.classList.toggle('error', isError);
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    node.hidden = true;
  }, 3800);
}
function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}
function labelStatus(s) {
  return ({ todo: 'To Do', in_progress: 'In Progress', done: 'Completed' })[s] || s;
}
function labelPriority(p) {
  return p.charAt(0).toUpperCase() + p.slice(1);
}
function isOverdue(task) {
  return Boolean(task.dueDate && task.dueDate < new Date().toISOString().slice(0, 10) && task.status !== 'done');
}
function fmtDue(date) {
  if (!date) return 'No due date';
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}
function createAction(text, aria, onClick, danger = false) {
  const button = el('button', `icon-btn${danger ? ' danger' : ''}`, text);
  button.type = 'button';
  button.setAttribute('aria-label', aria);
  button.title = aria;
  button.addEventListener('click', onClick);
  return button;
}

function taskRow(task) {
  const row = el('article', 'task-row');
  const nameCell = el('div', 'task-primary');
  const toggle = el('button', `complete-check${task.status === 'done' ? ' is-done' : ''}`, task.status === 'done' ? '✓' : '');
  toggle.type = 'button';
  toggle.title = task.status === 'done' ? 'Mark task as to do' : 'Mark task complete';
  toggle.setAttribute('aria-label', toggle.title);
  toggle.addEventListener('click', () => changeStatus(task.id, task.status === 'done' ? 'todo' : 'done'));
  const copy = el('div', 'task-copy');
  copy.append(el('strong', task.status === 'done' ? 'struck' : '', task.title));
  copy.append(el('p', '', task.description || 'No additional details'));
  nameCell.append(toggle, copy);

  const prio = el('div', 'priority-label');
  prio.append(el('span', `chip prio-${task.priority}`, labelPriority(task.priority)));
  const due = el('div', `due${isOverdue(task) ? ' is-overdue' : ''}`, fmtDue(task.dueDate));
  const status = el('div', 'status-label');
  status.append(el('span', `chip status-${task.status}`, labelStatus(task.status)));
  const actions = el('div', 'actions');
  actions.append(createAction('✎', `Edit ${task.title}`, () => openEdit(task)));
  actions.append(createAction('🗑', `Delete ${task.title}`, () => deleteTask(task), true));
  row.append(nameCell, prio, due, status, actions);
  return row;
}
function renderEmpty() {
  const empty = el('div', 'empty-state');
  empty.append(el('span', 'empty-symbol', '▤'));
  empty.append(el('h3', '', state.search || state.status || state.priority ? 'No matching tasks' : 'Start with your first task'));
  empty.append(el('p', '', state.search || state.status || state.priority ? 'Try removing a filter or changing your search.' : 'Create a task to start tracking your progress.'));
  if (!state.search && !state.status && !state.priority) {
    const add = el('button', 'btn btn-primary', '+ Create first task');
    add.addEventListener('click', openCreate);
    empty.append(add);
  }
  listNode.replaceChildren(empty);
}
function renderTasks(data, meta) {
  state.tasks = data;
  state.meta = meta;
  if (!data.length) renderEmpty();
  else listNode.replaceChildren(...data.map(taskRow));
  $('#task-count').textContent = meta.total;
  const start = meta.total ? (meta.page - 1 ) * meta.limit + 1 : 0;
  const end = Math.min(meta.page * meta.limit, meta.total);
  $('#pagination-label').textContent = `Showing ${start}–${end} of ${meta.total} tasks`;
  $('#page-indicator').textContent = `${meta.page} / ${Math.max(1, meta.pageCount)}`;
  $('#prev-page').disabled = !meta.hasPrevious;
  $('#next-page').disabled = !meta.hasNext;
}
async function loadStats() {
  const { data } = await api('/api/tasks/stats');
  $('#stat-total').textContent = data.total;
  $('#stat-progress').textContent = data.in_progress;
  $('#stat-done').textContent = data.done;
  $('#stat-overdue').textContent = data.overdue;
  $('#nav-total').textContent = data.total;
}
async function loadTasks() {
  const query = new URLSearchParams({ page: String(state.page), limit: String(state.limit), sortBy: state.sortBy, order: state.order });
  if (state.status) query.set('status', state.status);
  if (state.priority) query.set('priority', state.priority);
  if (state.search) query.set('search', state.search);
  const response = await api(`/api/tasks?${query}`);
  if (!response.data.length && state.page > 1) {
    state.page -= 1;
    return loadTasks();
  }
  renderTasks(response.data, response.meta);
}
async function refresh() {
  try {
    await Promise.all([loadStats(), loadTasks()]);
  }
  catch (err) {
    toast(err.message, true);
    listNode.replaceChildren(el('p', 'loading', 'Unable to load tasks. Is the server running?'));
  }
}
async function changeStatus(id, status) {
  try {
    await api(`/api/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    await refresh();
    toast('Task status updated.');
  }
  catch (err) {
    toast(err.message, true);
  }
}
async function deleteTask(task) {
  if (!window.confirm(`Delete "${task.title}"? This action cannot be undone.`)) return;
  try {
    await api(`/api/tasks/${task.id}`, { method: 'DELETE' });
    await refresh();
    toast('Task deleted.');
  }
  catch (err) {
    toast(err.message, true);
  }
}
function openCreate() {
  state.editingId = null;
  form.reset();
  $('#form-error').hidden = true;
  $('#dialog-title').textContent = 'Create a task';
  $('#save-task').textContent = 'Create task';
  dialog.showModal();
  $('#title').focus();
}
function openEdit(task) {
  state.editingId = task.id;
  form.reset();
  $('#form-error').hidden = true;
  $('#dialog-title').textContent = 'Edit task';
  $('#save-task').textContent = 'Save changes';
  $('#title').value = task.title;
  $('#description').value = task.description;
  $('#status').value = task.status;
  $('#priority').value = task.priority;
  $('#due-date').value = task.dueDate || '';
  dialog.showModal();
  $('#title').focus();
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  $('#form-error').hidden = true;
  const payload = { title: $('#title').value.trim(), description: $('#description').value,
    status: $('#status').value, priority: $('#priority').value, dueDate: $('#due-date').value || null };
  if (payload.title.length < 3) {
    $('#form-error').textContent = 'Title must contain at least 3 characters.';
    $('#form-error').hidden = false;
    return;
  }
  const save = $('#save-task');
  save.disabled = true;
  try {
    const editing = Boolean(state.editingId);
    await api(editing ? `/api/tasks/${state.editingId}` : '/api/tasks', {
      method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload)
    });
    dialog.close();
    state.page = 1;
    await refresh();
    toast(editing ? 'Task updated successfully.' : 'Task created successfully.');
  } catch (err) {
    $('#form-error').textContent = err.message;
    $('#form-error').hidden = false;
  }
  finally {
    save.disabled = false;
  }
});
$('#new-task').addEventListener('click', openCreate);
$('#close-dialog').addEventListener('click', () => dialog.close());
$('#cancel-dialog').addEventListener('click', () => dialog.close());
$('#search').addEventListener('input', (event) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.search = event.target.value.trim();
    state.page = 1;
    loadTasks().catch ((err) => toast(err.message, true));
  }, 250);
});
$('#priority-filter').addEventListener('change', (event) => {
  state.priority = event.target.value;
  state.page = 1;
  loadTasks().catch ((err) => toast(err.message, true));
});
$('#sort').addEventListener('change', (event) => {
  [state.sortBy, state.order] = event.target.value.split(':');
  state.page = 1;
  loadTasks().catch ((err) => toast(err.message, true));
});
document.querySelectorAll('[data-status]').forEach((button) => button.addEventListener('click', () => {
  state.status = button.dataset.status;
  state.page = 1;
  document.querySelectorAll('[data-status]').forEach((link) => link.classList.toggle('active', link === button));
  loadTasks().catch ((err) => toast(err.message, true));
}));
$('#prev-page').addEventListener('click', () => {
  if (state.page > 1) {
    state.page -= 1;
    loadTasks().catch ((err) => toast(err.message, true));
  }
});
$('#next-page').addEventListener('click', () => {
  if (state.meta?.hasNext) {
    state.page += 1;
    loadTasks().catch ((err) => toast(err.message, true));
  }
});
api('/api/health').then(() => {
  $('#api-health').textContent = 'API connected';
}).catch (() => {
  $('#api-health').textContent = 'API unavailable';
});
refresh();
