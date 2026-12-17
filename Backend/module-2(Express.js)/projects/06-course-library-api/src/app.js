// App factory: createApp() can be used by the real server and by automated tests.
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const config = require('./config/env');
const CourseRepository = require('./repositories/courseRepository');
const createCourseRoutes = require('./routes/courseRoutes');
const createUploadRoutes = require('./routes/uploadRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

function createApp(options = {}) {
  const app = express();
  const repository = options.repository || new CourseRepository();
  const uploadDirectory = options.uploadDirectory || config.uploadDirectory;

  app.disable('x-powered-by');

  // Third-party middleware: each one has a separate responsibility.
  app.use(helmet());
  app.use(cors({ origin: config.clientOrigin, credentials: true }));
  app.use(morgan('dev'));

  // Built-in body parsers must run before routes that read req.body.
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: true, limit: '100kb' }));

  // Parse normal and signed cookies before session routes.
  app.use(cookieParser(config.cookieSecret));

  // Serve only the dedicated upload directory, not project source files.
  app.use('/uploads', express.static(uploadDirectory));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'Course Library API' });
  });
  app.use('/api/courses', createCourseRoutes(repository));
  app.use('/api/uploads', createUploadRoutes({
    uploadDirectory,
    maxFileSizeBytes: config.maxFileSizeBytes
  }));
  app.use('/api/session', sessionRoutes);

  // Keep the 404 handler after all valid routes and error handler last.
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
