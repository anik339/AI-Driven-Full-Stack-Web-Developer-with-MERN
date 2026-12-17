const multer = require('multer');

// Express recognises this as error middleware because it has four parameters.
function errorHandler(error, _req, res, _next) {
  let statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  let message = error.message || 'Internal server error.';

  if (error instanceof multer.MulterError) {
    statusCode = 400;
    message = error.code === 'LIMIT_FILE_SIZE'
      ? 'The selected file is larger than the upload limit.'
      : 'The upload request could not be processed.';
  }

  // Invalid JSON from express.json() is a client error, not a server failure.
  if (error instanceof SyntaxError && Object.prototype.hasOwnProperty.call(error, 'body')) {
    statusCode = 400;
    message = 'Request body contains invalid JSON.';
  }

  if (statusCode >= 500) {
    console.error(error); // Detailed error belongs in server logs, not the client response.
    message = 'Internal server error.';
  }
  res.status(statusCode).json({ error: statusCode >= 500 ? 'Server Error' : 'Request Error', message });
}
module.exports = errorHandler;
