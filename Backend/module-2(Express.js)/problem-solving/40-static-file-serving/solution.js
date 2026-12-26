// Problem 40: Static File Serving
// Goal: GET /assets/hello.txt
// HINT: express.static serves only files in public directory
const express = require('express');
const app = express();
app.use(express.json({ limit: '16kb' })); // Parse JSON, keep body size bounded.

// Solution: read each line, hide it, then reproduce yourself.
const path = require("node:path");
app.use("/assets", express.static(path.join(__dirname, "public")));

// Start locally if you run this specific file.
if (require.main === module) {
  const port = Number(process.env.PORT) || 4540;
  app.listen(port, () => console.log('Practice 40 -> http://localhost:' + port));
}
module.exports = app;
