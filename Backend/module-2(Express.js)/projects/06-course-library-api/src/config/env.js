// Load the .env file from the project root, even if npm was run from Backend/.
const path = require('node:path');
const dotenv = require('dotenv');
const projectRoot = path.resolve(__dirname, '../..');
dotenv.config({ path: path.join(projectRoot, '.env') });

const port = Number(process.env.PORT || 4606);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error('PORT must be an integer between 0 and 65535.');
}

const maxFileSizeMb = Number(process.env.MAX_FILE_SIZE_MB || 3);
if (!Number.isFinite(maxFileSizeMb) || maxFileSizeMb <= 0 || maxFileSizeMb > 10) {
  throw new Error('MAX_FILE_SIZE_MB must be greater than 0 and no more than 10.');
}

module.exports = {
  projectRoot,
  port,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://127.0.0.1:5500',
  cookieSecret: process.env.COOKIE_SECRET || 'local-demo-secret-change-before-sharing',
  maxFileSizeBytes: Math.floor(maxFileSizeMb * 1024 * 1024),
  uploadDirectory: path.join(projectRoot, 'uploads')
};
