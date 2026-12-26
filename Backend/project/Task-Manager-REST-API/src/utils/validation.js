const { HttpError } = require('./http-error');

// বাংলা: Frontend-এর validation থাকলেও Backend-এ আবার validation আবশ্যক।
const STATUS = ['todo', 'in_progress', 'done'];
const PRIORITY = ['low', 'medium', 'high'];
const ALLOWED_FIELDS = ['title', 'description', 'status', 'priority', 'dueDate'];

function plainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
}
function bad(message, details = null) {
  throw new HttpError(400, 'VALIDATION_ERROR', message, details);
}
function validDate(value) {
  if (value === null) return true;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const n = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(n.getTime()) && n.toISOString().slice(0, 10) === value;
}
function validateTask(body, { partial = false } = {}) {
  if (!plainObject(body)) bad('Request body must be a JSON object.');
  const keys = Object.keys(body);
  if (partial && keys.length === 0) bad('At least one field is required for an update.');
  const unknown = keys.filter((key) => !ALLOWED_FIELDS.includes(key));
  if (unknown.length) bad(`Unknown field(s): ${unknown.join(', ')}.`, { allowedFields: ALLOWED_FIELDS });
  if (!partial && !Object.hasOwn(body, 'title')) bad('title is required.');
  const result = {};
  if (Object.hasOwn(body, 'title')) {
    if (typeof body.title !== 'string') bad('title must be text.');
    const title = body.title.trim();
    if (title.length < 3 || title.length > 120) bad('title must be 3–120 characters.');
    result.title = title;
  }
  if (Object.hasOwn(body, 'description')) {
    if (typeof body.description !== 'string' || body.description.length > 1000) {
      bad('description must be text, maximum 1000 characters.');
    }
    result.description = body.description.trim();
  }
  if (Object.hasOwn(body, 'status')) {
    if (!STATUS.includes(body.status)) bad(`status must be one of: ${STATUS.join(', ')}.`);
    result.status = body.status;
  }
  if (Object.hasOwn(body, 'priority')) {
    if (!PRIORITY.includes(body.priority)) bad(`priority must be one of: ${PRIORITY.join(', ')}.`);
    result.priority = body.priority;
  }
  if (Object.hasOwn(body, 'dueDate')) {
    if (!validDate(body.dueDate)) bad('dueDate must be a real YYYY-MM-DD date or null.');
    result.dueDate = body.dueDate;
  }
  return result;
}

function one(value) {
  return Array.isArray(value) ? undefined : value;
}
function parseListQuery(query) {
  const status = one(query.status);
  const priority = one(query.priority);
  const search = one(query.search) ?? '';
  const sortBy = one(query.sortBy) ?? 'createdAt';
  const order = one(query.order) ?? 'desc';
  const pageStr = one(query.page) ?? '1';
  const limitStr = one(query.limit) ?? '10';
  if (status !== undefined && !STATUS.includes(status)) bad('Invalid status filter.');
  if (priority !== undefined && !PRIORITY.includes(priority)) bad('Invalid priority filter.');
  if (typeof search !== 'string' || search.length > 100) bad('search must be 100 characters or less.');
  if (!['createdAt', 'updatedAt', 'dueDate', 'title', 'priority'].includes(sortBy)) bad('Invalid sortBy value.');
  if (!['asc', 'desc'].includes(order)) bad('order must be asc or desc.');
  if (!/^\d+$/.test(String(pageStr)) || !/^\d+$/.test(String(limitStr))) bad('page and limit must be positive integers.');
  const page = Number(pageStr), limit = Number(limitStr);
  if (!Number.isSafeInteger(page) || page < 1) bad('page must be >= 1.');
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) bad('limit must be between 1 and 100.');
  return { status, priority, search: search.trim(), sortBy, order, page, limit };
}
module.exports = { validateTask, parseListQuery, STATUS, PRIORITY };
