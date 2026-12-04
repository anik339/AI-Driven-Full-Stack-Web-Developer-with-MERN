// বাংলা নোট: http.createServer request/response, status code ও content type।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const http = require('node:http');
// Port can be overridden: $env:PORT=4100 in PowerShell.
const PORT = Number(process.env.PORT) || 4100;
const server = http.createServer((req, res) => {
  // Status 200 = OK; Content-Type tells browser response type.
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Hello from the HTTP server!');
});
// A server keeps running until Ctrl+C.
server.listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
