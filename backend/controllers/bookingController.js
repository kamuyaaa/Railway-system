const Booking = require('../models/Booking');
const Train = require('../models/Train');

exports.createBooking = async (req, res) => {
  try {
    const { trainId, seats, journeyDate, passengers } = req.body;
    
    const train = await Train.findById(trainId);
    if (!train || train.status !== 'active') {
      return res.status(400).json({ message: 'Train not available for booking' });
    }
    
    if (train.availableSeats < seats) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }
    
    const totalFare = train.farePerSeat * seats;
    
    const booking = new Booking({
      train: trainId,
      user: req.user.id,
      seats,
      totalFare,
      journeyDate,
      passengers
    });
    
    const savedBooking = await booking.save();
    train.availableSeats -= seats;
    await train.save();
    
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('train', 'name trainNumber source destination departureTime');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBookingByPnr = async (req, res) => {
  try {
    const booking = await Booking.findOne({ pnr: req.params.pnr })
      .populate('train')
      .populate('user', 'name email');
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (booking.user._id.toString() !== req.user.id && !['admin', 'cashier'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Unauthorized to view this booking' });
    }
    
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (booking.user.toString() !== req.user.id && !['admin', 'cashier'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Unauthorized to cancel this booking' });
    }
    
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }
    
    booking.status = 'cancelled';
    booking.paymentStatus = 'refunded';
    
    const train = await Train.findById(booking.train);
    train.availableSeats += booking.seats;
    
    await Promise.all([booking.save(), train.save()]);
    
    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};