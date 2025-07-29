const express = require('express');
const router = express.Router();
const {
  getAllTrains,
  getTrain,
  createTrain,
  updateTrain,
  cancelTrain
} = require('../controllers/trainController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', getAllTrains);
router.get('/:id', getTrain);
router.post('/', authenticate, authorize(['admin']), createTrain);
router.put('/:id', authenticate, authorize(['admin']), updateTrain);
router.patch('/:id/cancel', authenticate, authorize(['admin']), cancelTrain);

module.exports = router;