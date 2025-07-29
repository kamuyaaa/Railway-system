const express = require('express');
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  getBookingByPnr,
  cancelBooking
} = require('../controllers/bookingController');
const { authenticate } = require('../middleware/auth');

router.post('/', authenticate, createBooking);
router.get('/my-bookings', authenticate, getUserBookings);
router.get('/:pnr', authenticate, getBookingByPnr);
router.patch('/:id/cancel', authenticate, cancelBooking);

module.exports = router;