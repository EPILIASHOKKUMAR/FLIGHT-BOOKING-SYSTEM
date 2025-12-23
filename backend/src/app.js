const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const flightRoutes = require('./routes/flightRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const walletRoutes = require('./routes/walletRoutes');

// Models for stats
const Flight = require('./models/Flight');
const Booking = require('./models/Booking');
const Wallet = require('./models/Wallet');

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/flights', flightRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/wallet', walletRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Statistics endpoint - Dashboard data
app.get('/api/stats', async (req, res) => {
  try {
    const totalFlights = await Flight.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const wallet = await Wallet.findOne();
    
    const bookings = await Booking.find();
    const totalRevenue = bookings.reduce((sum, b) => sum + b.finalPrice, 0);
    
    const popularRoutes = await Booking.aggregate([
      {
        $group: {
          _id: { from: '$departureCity', to: '$arrivalCity' },
          count: { $sum: 1 },
          revenue: { $sum: '$finalPrice' },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    const airlineStats = await Booking.aggregate([
      {
        $group: {
          _id: '$airline',
          bookings: { $sum: 1 },
          revenue: { $sum: '$finalPrice' },
        },
      },
      { $sort: { bookings: -1 } },
    ]);

    res.json({
      totalFlights,
      totalBookings,
      totalRevenue,
      walletBalance: wallet?.balance || 50000,
      popularRoutes,
      airlineStats,
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = app;
