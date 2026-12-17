// App configuration is separated from the file that opens the network port.
const express = require('express');
const healthRoutes = require('./routes/healthRoutes');
const requestLogger = require('./middleware/requestLogger');
const app = express();
app.use(express.json());
app.use(requestLogger);
app.use('/api/health', healthRoutes);
module.exports = app;
