const express = require('express');
const createUploadMiddleware = require('../middleware/uploadMiddleware');
const { uploadOne } = require('../controllers/uploadController');

function createUploadRoutes(options) {
  const router = express.Router();
  router.post('/', createUploadMiddleware(options), uploadOne);
  return router;
}
module.exports = createUploadRoutes;
