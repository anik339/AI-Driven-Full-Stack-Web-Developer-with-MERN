// Lesson 12: Node libuv Event Loop (Supplement)
// Run: npm run express:lesson:12
// বাংলা: Screenshot extra: libuv, event-loop phases, threadpool, fs async; not an Express API lesson।
const express = require('express');
const fs = require('node:fs/promises');
const app = express();
app.get('/event-loop', async (req, res) => {
  const started = Date.now();
  // Non-blocking file I/O lets Node handle other requests while waiting.
  const contents = await fs.readFile(__filename, 'utf8');
  res.json({ fileCharacters: contents.length, elapsedMs: Date.now() - started });
});
app.get('/', (req, res) => res.send('Try /event-loop'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4312;
  app.listen(port, () => console.log('Lesson 12: http://localhost:' + port));
}
module.exports = app;
