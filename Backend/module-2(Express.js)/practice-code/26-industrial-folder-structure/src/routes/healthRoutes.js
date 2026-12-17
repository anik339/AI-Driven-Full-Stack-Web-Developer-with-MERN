// A route file maps HTTP methods/paths to controller functions.
const express = require('express');
const { getHealth } = require('../controllers/healthController');
const router = express.Router();
router.get('/', getHealth);
module.exports = router;
