const Flight = require('../models/Flight');
const { calculateSurgePrice, recordBookingAttempt } = require('../utils/surgePricing');

// GET /api/flights/search?departure=DEL&arrival=BOM
const searchFlights = async (req, res) => {
  try {
    const { departure, arrival } = req.query;

    if (!departure || !arrival) {
      return res.status(400).json({ message: 'Departure and arrival cities are required' });
    }

    const flights = await Flight.find({
      departureCity: { $regex: new RegExp(departure, 'i') },
      arrivalCity: { $regex: new RegExp(arrival, 'i') },
    }).limit(10);

    // Update surge pricing for each flight
    const flightsWithSurge = await Promise.all(
      flights.map(async (flight) => {
        const surgeData = calculateSurgePrice(flight);
        return {
          id: flight._id,
          flightId: flight.flightId,
          airline: flight.airline,
          departure: flight.departureCity,
          arrival: flight.arrivalCity,
          departureTime: flight.departureTime,
          arrivalTime: flight.arrivalTime,
          basePrice: flight.basePrice,
          price: surgeData.currentPrice,
          surgePercent: surgeData.surgePercent,
          surgeResetTime: surgeData.surgeResetTime,
          seatsAvailable: flight.seatsAvailable,
        };
      })
    );

    res.json(flightsWithSurge);
  } catch (error) {
    console.error('Search flights error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/flights/:id
const getFlightById = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);

    if (!flight) {
      return res.status(404).json({ message: 'Flight not found' });
    }

    // Record booking attempt (user viewing flight details = intent to book)
    const surgeData = await recordBookingAttempt(flight);

    res.json({
      id: flight._id,
      flightId: flight.flightId,
      airline: flight.airline,
      departure: flight.departureCity,
      arrival: flight.arrivalCity,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      basePrice: flight.basePrice,
      price: surgeData.currentPrice,
      surgePercent: surgeData.surgePercent,
      surgeResetTime: surgeData.surgeResetTime,
      seatsAvailable: flight.seatsAvailable,
    });
  } catch (error) {
    console.error('Get flight error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/flights (all flights)
const getAllFlights = async (req, res) => {
  try {
    const flights = await Flight.find().limit(20);

    const flightsData = flights.map((flight) => {
      const surgeData = calculateSurgePrice(flight);
      return {
        id: flight._id,
        flightId: flight.flightId,
        airline: flight.airline,
        departure: flight.departureCity,
        arrival: flight.arrivalCity,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        basePrice: flight.basePrice,
        price: surgeData.currentPrice,
        surgePercent: surgeData.surgePercent,
        surgeResetTime: surgeData.surgeResetTime,
        seatsAvailable: flight.seatsAvailable,
      };
    });

    res.json(flightsData);
  } catch (error) {
    console.error('Get all flights error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { searchFlights, getFlightById, getAllFlights };
