const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const Wallet = require('../models/Wallet');
const { generatePNR } = require('../utils/generatePNR');
const { generateTicketPDF } = require('../utils/pdfGenerator');
const { calculateSurgePrice } = require('../utils/surgePricing');
const { getOrCreateWallet } = require('./walletController');

// POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { flightId, passengerName, passengerEmail, passengerPhone, passengerAge } = req.body;

    // Validate input
    if (!flightId || !passengerName || !passengerEmail || !passengerPhone || !passengerAge) {
      return res.status(400).json({ message: 'All passenger details are required' });
    }

    // Get flight
    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    // Check seats
    if (flight.seatsAvailable <= 0) {
      return res.status(400).json({ message: 'No seats available' });
    }

    // Calculate price with surge
    const surgeData = calculateSurgePrice(flight);
    const finalPrice = surgeData.currentPrice;

    // Check wallet balance
    const wallet = await getOrCreateWallet();
    if (wallet.balance < finalPrice) {
      return res.status(400).json({ 
        message: 'Insufficient wallet balance',
        required: finalPrice,
        available: wallet.balance,
      });
    }

    // Deduct from wallet
    wallet.balance -= finalPrice;
    wallet.transactions.push({
      type: 'debit',
      amount: finalPrice,
      description: `Flight booking: ${flight.departureCity} → ${flight.arrivalCity}`,
    });
    await wallet.save();

    // Update flight seats
    flight.seatsAvailable -= 1;
    await flight.save();

    // Generate unique PNR
    let pnr;
    let isUnique = false;
    while (!isUnique) {
      pnr = generatePNR();
      const existing = await Booking.findOne({ pnr });
      if (!existing) isUnique = true;
    }

    // Create booking
    const booking = await Booking.create({
      pnr,
      flightId: flight._id,
      passengerName,
      passengerEmail,
      passengerPhone,
      passengerAge,
      airline: flight.airline,
      route: `${flight.departureCity} → ${flight.arrivalCity}`,
      basePrice: flight.basePrice,
      surgePercent: surgeData.surgePercent,
      pricePaid: finalPrice,
    });

    res.status(201).json({
      message: 'Booking confirmed',
      booking: {
        pnr: booking.pnr,
        airline: booking.airline,
        route: booking.route,
        passengerName: booking.passengerName,
        basePrice: booking.basePrice,
        surgePercent: booking.surgePercent,
        pricePaid: booking.pricePaid,
        bookingDate: booking.bookingDate,
      },
      walletBalance: wallet.balance,
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/bookings
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ bookingDate: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/bookings/:pnr
const getBookingByPNR = async (req, res) => {
  try {
    const booking = await Booking.findOne({ pnr: req.params.pnr.toUpperCase() });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/bookings/:pnr/ticket
const downloadTicket = async (req, res) => {
  try {
    const booking = await Booking.findOne({ pnr: req.params.pnr.toUpperCase() });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const pdfBuffer = await generateTicketPDF(booking);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=ticket-${booking.pnr}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Download ticket error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createBooking, getAllBookings, getBookingByPNR, downloadTicket };
