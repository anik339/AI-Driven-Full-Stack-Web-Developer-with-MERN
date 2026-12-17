// A controller reads request data and decides which response to send.
const healthService = require('../services/healthService');
function getHealth(_req, res) {
  res.status(200).json(healthService.getStatus());
}
module.exports = { getHealth };
