// Lesson 13: V8 Engine and Execution (Supplement)
// Run: npm run express:lesson:13
// বাংলা: Screenshot extra: V8 bytecode, JIT, garbage collection (high-level), process.memoryUsage।
const express = require('express');
const app = express();
app.get('/runtime', (req, res) => {
  // process.versions.v8 is the V8 version embedded in this Node runtime.
  res.json({
    node: process.version,
    v8: process.versions.v8,
    heapUsedMB: +(process.memoryUsage().heapUsed / 1048576).toFixed(2)
  });
});
app.get('/', (req, res) => res.send('Try /runtime'));

// Node.js only starts listening when YOU run this file directly.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4313;
  app.listen(port, () => console.log('Lesson 13: http://localhost:' + port));
}
module.exports = app;
