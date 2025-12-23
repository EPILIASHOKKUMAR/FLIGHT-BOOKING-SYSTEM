const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  flightId: {
    type: String,
    required: true,
    unique: true,
  },
  airline: {
    type: String,
    required: true,
  },
  departureCity: {
    type: String,
    required: true,
  },
  arrivalCity: {
    type: String,
    required: true,
  },
  departureTime: {
    type: Date,
    required: true,
  },
  arrivalTime: {
    type: Date,
    required: true,
  },
  basePrice: {
    type: Number,
    required: true,
    min: 1500,
    max: 15000,
  },
  currentPrice: {
    type: Number,
    required: true,
  },
  surgePercent: {
    type: Number,
    default: 0,
  },
  bookingAttempts: [{
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
  seatsAvailable: {
    type: Number,
    default: 60,
  },
}, { timestamps: true });

module.exports = mongoose.model('Flight', flightSchema);
