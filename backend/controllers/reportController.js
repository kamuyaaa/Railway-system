const Booking = require('../models/Booking');

exports.getRevenueReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const match = {};
    if (startDate && endDate) {
      match.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const report = await Booking.aggregate([
      { $match: match },
      { $group: {
        _id: null,
        totalBookings: { $sum: 1 },
        totalRevenue: { $sum: '$totalFare' },
        cancelledBookings: {
          $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] }
        },
        refundedAmount: {
          $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, '$totalFare', 0] }
        }
      }}
    ]);
    
    res.json(report[0] || {
      totalBookings: 0,
      totalRevenue: 0,
      cancelledBookings: 0,
      refundedAmount: 0
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTrainUtilizationReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const match = {};
    if (startDate && endDate) {
      match.journeyDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const report = await Booking.aggregate([
      { $match: { ...match, status: 'confirmed' } },
      { $group: {
        _id: '$train',
        totalBookings: { $sum: 1 },
        totalSeatsBooked: { $sum: '$seats' },
        totalRevenue: { $sum: '$totalFare' }
      }},
      { $lookup: {
        from: 'trains',
        localField: '_id',
        foreignField: '_id',
        as: 'trainDetails'
      }},
      { $unwind: '$trainDetails' },
      { $project: {
        trainNumber: '$trainDetails.trainNumber',
        trainName: '$trainDetails.name',
        source: '$trainDetails.source',
        destination: '$trainDetails.destination',
        totalSeats: '$trainDetails.totalSeats',
        totalBookings: 1,
        totalSeatsBooked: 1,
        totalRevenue: 1,
        utilizationPercentage: {
          $multiply: [
            { $divide: ['$totalSeatsBooked', '$trainDetails.totalSeats'] },
            100
          ]
        }
      }}
    ]);
    
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};