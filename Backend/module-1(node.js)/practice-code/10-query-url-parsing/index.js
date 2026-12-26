// বাংলা নোট: new URL দিয়ে query parameter পড়া এবং validate করা।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
const http = require('node:http');
const PORT = Number(process.env.PORT) || 4103;
http.createServer((req, res) => {
  // Base URL is needed because req.url is usually a relative path.
  const address = new URL(req.url, 'http://localhost');
  const name = address.searchParams.get('name') || 'Student';
  const ageText = address.searchParams.get('age');
  const age = Number(ageText);
  res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
  // Validate untrusted input before using it.
  res.end(JSON.stringify({pathname: address.pathname, name, age: ageText && Number.isFinite(age) ? age : null}));
}).listen(PORT, () => console.log(`Try: http://localhost:${PORT}/profile?name=Anik&age=22`));
