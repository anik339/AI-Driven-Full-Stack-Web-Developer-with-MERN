// Middleware handles cross-cutting work before the controller runs.
function requestLogger(req, _res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
}
module.exports = requestLogger;
