// বাংলা নোট: req.url আর req.method দেখে route ও 404 response তৈরি।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const http = require('node:http');
const PORT = Number(process.env.PORT) || 4101;
http.createServer((req, res) => {
  // Route 1: home URL.
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Home route');
  }
  // Route 2: health check.
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  // Unknown route: send correct 404 status.
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({error: 'Not Found'}));
}).listen(PORT, () => console.log(`Routes: http://localhost:${PORT}/health`));
