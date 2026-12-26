const { HttpError } = require('../utils/http-error');

function notFound(req, res, next) {
  next(new HttpError(404, 'ROUTE_NOT_FOUND', 'This API route does not exist.'));
}

// Express identifies an error handler by its 4 parameters (err, req, res, next).
// বাংলা: এক জায়গায় সব Error JSON আকারে ফেরত যায়, তাই debugging সহজ হয়।
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  let normalized = err;
  if (err.type === 'entity.parse.failed') {
    normalized = new HttpError(400, 'INVALID_JSON', 'Invalid JSON request body.');
  } else if (err.type === 'entity.too.large') {
    normalized = new HttpError(413, 'BODY_TOO_LARGE', 'Request JSON body is too large.');
  }
  const status = normalized instanceof HttpError ? normalized.status : 500;
  const code = normalized instanceof HttpError ? normalized.code : 'INTERNAL_SERVER_ERROR';
  if (status >= 500) console.error(`[${req.requestId}]`, err);
  res.status(status).json({ error: {
      code, message: status >= 500 ? 'An unexpected server error occurred.' : normalized.message,
      ...(status < 500 && normalized.details ? { details: normalized.details } : {}),
      requestId: req.requestId
    } });
}
module.exports = { notFound, errorHandler };
