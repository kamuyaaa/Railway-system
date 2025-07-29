const Train = require('../models/Train');

exports.getAllTrains = async (req, res) => {
  try {
    const { source, destination, date } = req.query;
    let query = { status: 'active' };
    
    if (source) query.source = source;
    if (destination) query.destination = destination;
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.departureTime = { $gte: startDate, $lte: endDate };
    }
    
    const trains = await Train.find(query);
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTrain = async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }
    res.json(train);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTrain = async (req, res) => {
  try {
    const train = new Train(req.body);
    const savedTrain = await train.save();
    res.status(201).json(savedTrain);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateTrain = async (req, res) => {
  try {
    const train = await Train.findByIdAndUpdate(req.params.id, req.body, { 
      new: true,
      runValidators: true
    });
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }
    res.json(train);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.cancelTrain = async (req, res) => {
  try {
    const train = await Train.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }
    res.json(train);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};