// Local-only static server and narrow API proxy. No new npm dependency or CORS change.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const root = path.dirname(fileURLToPath(import.meta.url));
const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']], ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ...['api', 'app', 'ui'].map(name => ['/js/' + name + '.js', ['js/' + name + '.js', 'text/javascript; charset=utf-8']])
]);
const apiPath = /^\/api\/products(?:\/low-stock|\/[a-f0-9]{24}(?:\/stock)?)?$/i;
function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}
export function createServer({ apiPort = 4602 } = {}) {
  return http.createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    // Reject non-loopback Host headers and malformed request URLs.
    if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || '')) return send(res, 403, {message: 'Local access only'});
    let url;
    try {
      url = new URL(req.url, 'http://127.0.0.1');
    } catch {
      return send(res, 400, {message: 'Invalid request URL'});
    }
    if (apiPath.test(url.pathname)) {
      if (!['GET', 'POST', 'PATCH', 'DELETE'].includes(req.method)) return send(res, 405, {message: 'Method not allowed'});
      // Browser requests from another website cannot mutate our local learning DB.
      const origin = req.headers.origin;
      if (origin && origin !== 'http://' + req.headers.host) return send(res, 403, {message: 'Origin not allowed'});
      if (['POST', 'PATCH'].includes(req.method) && !/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return send(res, 415, {message: 'JSON required'});
      const upstream = http.request({
        hostname: '127.0.0.1', port: apiPort, path: url.pathname + url.search, method: req.method,
        headers: { ...(req.headers['content-type'] ? {'content-type': req.headers['content-type']} : {}), ...(req.headers['content-length'] ? {'content-length': req.headers['content-length']} : {}) },
        timeout: 8000
      }, response => {
        res.writeHead(response.statusCode || 502, {'Content-Type': response.headers['content-type'] || 'application/json', 'Cache-Control': 'no-store'});
        response.pipe(res);
      });
      upstream.on('timeout', () => upstream.destroy(new Error('API timeout')));
      upstream.on('error', () => {
        if (!res.headersSent) send(res, 502, {message: 'Inventory API is unavailable. Start the backend on port ' + apiPort + '.'}); else res.destroy();
      });
      req.on('aborted', () => upstream.destroy());
      req.pipe(upstream);
      return;
    }
    if (!['GET', 'HEAD'].includes(req.method)) return send(res, 405, {message: 'Method not allowed'});
    const asset = assets.get(url.pathname);
    if (!asset) return send(res, 404, {message: 'Not found'});
    try {
      const data = await readFile(path.join(root, asset[0]));
      res.writeHead(200, {
        'Content-Type': asset[1],
        'Cache-Control': 'no-store',
        'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      send(res, 500, {message: 'Unable to read asset'});
    }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const port = Number(process.env.CLIENT_PORT || 5507), apiPort = Number(process.env.INVENTORY_API_PORT || 4602);
  const server = createServer({apiPort});
  server.on('error', err => {
    console.error(err.message);
    process.exitCode = 1;
  });
  server.listen(port, '127.0.0.1', () => console.log('Stockroom: http://127.0.0.1:' + port + ' → Inventory API port ' + apiPort));
}
