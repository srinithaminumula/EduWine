const express = require('express');
const router = express.Router();
const { getHomeSummary } = require('../controllers/homeController');

// GET /api/home/summary
router.get('/summary', getHomeSummary);

module.exports = router;

