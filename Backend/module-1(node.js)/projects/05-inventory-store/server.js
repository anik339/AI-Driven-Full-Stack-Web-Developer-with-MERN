'use strict';
// Run from the Backend root using npm run project:XX.
const path = require('node:path');
const {createApp} = require('./src/http');
const domain = require('./src/domain');
const port = Number(process.env.PORT) || 4205;
const app = createApp(domain, {dataFile: process.env.DATA_FILE || path.join(__dirname, 'data', 'db.json')});
if (require.main === module) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Invalid PORT');
  app.listen(port, () => console.log(`Inventory & Order Management API => http://localhost:${app.address().port}`));
}
module.exports = {app, createApp, domain};
