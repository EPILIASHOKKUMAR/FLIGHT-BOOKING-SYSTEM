const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  pnr: {
    type: String,
    required: true,
    unique: true,
  },
  flightId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Flight',
    required: true,
  },
  passengerName: {
    type: String,
    required: true,
  },
  passengerEmail: {
    type: String,
    required: true,
  },
  passengerPhone: {
    type: String,
    required: true,
  },
  passengerAge: {
    type: Number,
    required: true,
  },
  airline: {
    type: String,
    required: true,
  },
  route: {
    type: String,
    required: true,
  },
  basePrice: {
    type: Number,
    required: true,
  },
  surgePercent: {
    type: Number,
    default: 0,
  },
  pricePaid: {
    type: Number,
    required: true,
  },
  bookingDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
