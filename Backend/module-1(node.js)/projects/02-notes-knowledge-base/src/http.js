'use strict';
// Shared infrastructure for THIS standalone project only.
// No external npm packages: Node built-in fs, http and path.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const fail = (status, message) => {
  throw new HttpError(status, message);
};
const now = () => new Date().toISOString();
const id = prefix => `${prefix}-${require('node:crypto').randomUUID()}`;
// Validate a user-provided string; never trust raw HTTP request bodies.
function text(value, label, min = 1, max = 160) {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max) fail(400,`${label} must be ${min}..${max} chars`);
  return value.trim();
}
function integer(value, label, min = 0, max = 100000) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) fail(400,`${label} must be an integer ${min}..${max}`);
  return n;
}
function pageOf(items, query) {
  const p = Math.max(1, Math.min(100000, Number(query.get('page')) || 1));
  const limit = Math.max(1, Math.min(50, Number(query.get('limit')) || 10));
  return {page: p, limit, total: items.length, items: items.slice((p - 1 )* limit, p * limit)};
}
// JSON file store, serialized mutation queue, and atomic temp-file write.
function createStore(file, seed) {
  let queue = Promise.resolve();
  async function read() {
    try {
      return JSON.parse(await fs.readFile(file, 'utf8'));
    }
    catch (e) {
      if (e.code !== 'ENOENT') throw e;
      await fs.mkdir(path.dirname(file), {recursive: true});
      await fs.writeFile(file, JSON.stringify(seed, null, 2));
      return structuredClone(seed);
    }
  }
  function update(mutator) {
    const work = queue.catch (() => {}).then(async() => {
      const state = await read();
      // An exception in mutator keeps old persisted state unchanged.
      const result = await mutator(state);
      const tmp =`${file}.${process.pid}.${require('node:crypto').randomUUID()}.tmp`;
      await fs.writeFile(tmp, JSON.stringify(state, null, 2) + '\n', 'utf8');
      try {
        await fs.rename(tmp, file);
      } finally {
        await fs.rm(tmp, {force: true}).catch (() => {});
      }
      return result;
    });
    queue = work.catch (() => {});
    return work;
  }
  return {read, update};
}
async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await(const part of req) {
    size += part.length;
    if (size > 1024 * 1024) fail(413, 'Body exceeds 1 MiB');
    chunks.push(part);
  }
  if (!size) return {};
  if (!req.headers['content-type']?.startsWith('application/json')) fail(415, 'Content-Type must be application/json');
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!value || typeof value !== 'object' || Array.isArray(value)) fail(400, 'Body must be an object');
    return value;
  }
  catch (e) {
    if (e instanceof HttpError) throw e;
    fail(400, 'Malformed JSON');
  }
}
function send(res, status, data, requestId) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    'X-Request-Id': requestId
  });
  res.end(JSON.stringify(data));
}
function createApp(domain, options = {}) {
  const dataFile = options.dataFile || path.join(__dirname, '..', 'data', 'db.json');
  const store = createStore(dataFile, domain.seed);
  return http.createServer(async(req, res) => {
    const requestId = id('req');
    const start = Date.now();
    try {
      const parsed = new URL(req.url || '/', 'http://localhost');
      const pathname = parsed.pathname;
      // Only one hardcoded public file is served; no directory traversal.
      if (pathname === '/' && req.method === 'GET') {
        const html = await fs.readFile(path.join(__dirname, '..', 'public', 'index.html'));
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options': 'nosniff'});
        return res.end(html);
      }
      if (pathname === '/health' && req.method === 'GET') return send(res, 200, {status: 'ok', service: domain.name, uptimeSeconds: Math.floor(process.uptime())}, requestId);
      if (!pathname.startsWith('/api/')) fail(404, 'Route not found');
      const body = ['POST', 'PUT', 'PATCH'].includes(req.method)?await readBody(req): {};
      const response = await domain.handle({method: req.method, parts: pathname.split('/').filter(Boolean).slice(1), query: parsed.searchParams, body, store});
      return send(res, response.status || 200, response.data, requestId);
    } catch (e) {
      // Clients receive safe error messages; server still logs diagnostics.
      if (!(e instanceof HttpError)) console.error('[server error]', e);
      return send(res, e.status || 500, {error: e instanceof HttpError?e.message: 'Internal server error'}, requestId);
    } finally {
      console.log(`${req.method} ${req.url} ${res.statusCode} ${Date.now() - start}ms`);
    }
  });
}
module.exports = {HttpError, fail, now, id, text, integer, pageOf, createApp};
