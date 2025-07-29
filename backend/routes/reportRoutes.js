const express = require('express');
const router = express.Router();
const {
  getRevenueReport,
  getTrainUtilizationReport
} = require('../controllers/reportController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/revenue', authenticate, authorize(['manager', 'admin']), getRevenueReport);
router.get('/train-utilization', authenticate, authorize(['manager', 'admin']), getTrainUtilizationReport);

module.exports = router;