// Reused by 5 projects: validation, file-backed JSON sample storage, pagination and errors.
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const express = require('express');
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const clone = value => JSON.parse(JSON.stringify(value));
function storeFor(file, seed, opts = {}) {
  let inMemory = clone(seed);
  const memory = opts.memory === true;
  const dataFile = opts.dataFile || file;
  if (!memory && !fs.existsSync(dataFile)) {
    fs.mkdirSync(path.dirname(dataFile), {recursive: true});
    fs.writeFileSync(dataFile, JSON.stringify(seed, null, 2), 'utf8');
  }
  function read() {
    return memory ? clone(inMemory) : JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  }
  function update(change) {
    const data = read();
    const result = change(data); // Throwing ApiError means no write happens.
    if (memory) inMemory = clone(data);
    else {
      // Atomic replacement is sufficient for this SINGLE PROCESS learning demo only.
      const temporary = `${dataFile}.${process.pid}.tmp`;
      fs.writeFileSync(temporary, JSON.stringify(data, null, 2));
      fs.renameSync(temporary, dataFile);
    }
    return result;
  }
  return { read, update };
}
function setup(app) {
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));
  app.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('X-Request-Id', randomUUID());
    next();
  });
}
function str(value, field, min = 1, max = 120) {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) throw new ApiError(400, `${field} must be ${min}-${max} characters`);
  return value.trim();
}
function integer(value, field, min = 1, max = Number.MAX_SAFE_INTEGER) {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new ApiError(400, `${field} must be an integer between ${min} and ${max}`);
  return n;
}
function choose(value, choices, field) {
  if (!choices.includes(value)) throw new ApiError(400, `${field} must be one of: ${choices.join(', ')}`);
  return value;
}
function idFor(records) {
  return records.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
function pagination(records, query) {
  const page = integer(query.page || 1, 'page', 1, 100000);
  const limit = integer(query.limit || 10, 'limit', 1, 50);
  return {page, limit, total: records.length, items: records.slice((page - 1 )* limit, page * limit)};
}
function finish(app, publicPath) {
  if (publicPath) app.use(express.static(publicPath));
  app.use((req, res) => res.status(404).json({error: 'Route not found'}));
  app.use((err, req, res, next) => {
    if (err.status) return res.status(err.status).json({error: err.message});
    if (err.type === 'entity.too.large') return res.status(413).json({error: 'Payload too large'});
    if (err.type === 'entity.parse.failed') return res.status(400).json({error: 'Invalid JSON'});
    console.error(err);
    res.status(500).json({error: 'Internal server error'});
  });
}
module.exports = {ApiError, storeFor, setup, str, integer, choose, idFor, pagination, finish};
