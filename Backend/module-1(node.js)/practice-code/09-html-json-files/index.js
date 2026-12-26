// বাংলা নোট: Content-Type ও readFile দিয়ে browser-এ HTML/JSON response দেওয়া।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const PORT = Number(process.env.PORT) || 4102;
http.createServer(async (req, res) => {
  if (req.url === '/api') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    return res.end(JSON.stringify({course: 'Node.js', lesson: 9}));
  }
  if (req.url === '/') {
    try {
      // Read a fixed filename; never trust arbitrary user-provided paths.
      const html = await fs.readFile(path.join(__dirname, 'page.html'));
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      return res.end(html);
    } catch (err) {
      console.error(err);
      res.writeHead(500);
      return res.end('Server error');
    }
  }
  res.writeHead(404);
  res.end('Not found');
}).listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
