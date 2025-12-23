require('dotenv').config();
const mongoose = require('mongoose');
const Flight = require('./models/Flight');
const Wallet = require('./models/Wallet');

// All major Indian airports
const airports = [
  { city: 'Delhi', code: 'DEL', name: 'Indira Gandhi International' },
  { city: 'Mumbai', code: 'BOM', name: 'Chhatrapati Shivaji Maharaj International' },
  { city: 'Bangalore', code: 'BLR', name: 'Kempegowda International' },
  { city: 'Chennai', code: 'MAA', name: 'Chennai International' },
  { city: 'Kolkata', code: 'CCU', name: 'Netaji Subhas Chandra Bose International' },
  { city: 'Hyderabad', code: 'HYD', name: 'Rajiv Gandhi International' },
  { city: 'Ahmedabad', code: 'AMD', name: 'Sardar Vallabhbhai Patel International' },
  { city: 'Pune', code: 'PNQ', name: 'Pune Airport' },
  { city: 'Goa', code: 'GOI', name: 'Goa International Airport' },
  { city: 'Jaipur', code: 'JAI', name: 'Jaipur International' },
  { city: 'Lucknow', code: 'LKO', name: 'Chaudhary Charan Singh International' },
  { city: 'Kochi', code: 'COK', name: 'Cochin International' },
  { city: 'Guwahati', code: 'GAU', name: 'Lokpriya Gopinath Bordoloi International' },
  { city: 'Bhubaneswar', code: 'BBI', name: 'Biju Patnaik International' },
  { city: 'Patna', code: 'PAT', name: 'Jay Prakash Narayan International' },
  { city: 'Chandigarh', code: 'IXC', name: 'Chandigarh International' },
  { city: 'Indore', code: 'IDR', name: 'Devi Ahilyabai Holkar Airport' },
  { city: 'Coimbatore', code: 'CJB', name: 'Coimbatore International' },
  { city: 'Nagpur', code: 'NAG', name: 'Dr. Babasaheb Ambedkar International' },
  { city: 'Varanasi', code: 'VNS', name: 'Lal Bahadur Shastri International' },
  { city: 'Srinagar', code: 'SXR', name: 'Sheikh ul-Alam International' },
  { city: 'Amritsar', code: 'ATQ', name: 'Sri Guru Ram Dass Jee International' },
  { city: 'Thiruvananthapuram', code: 'TRV', name: 'Trivandrum International' },
  { city: 'Mangalore', code: 'IXE', name: 'Mangalore International' },
  { city: 'Visakhapatnam', code: 'VTZ', name: 'Visakhapatnam Airport' },
  { city: 'Ranchi', code: 'IXR', name: 'Birsa Munda Airport' },
  { city: 'Raipur', code: 'RPR', name: 'Swami Vivekananda Airport' },
  { city: 'Udaipur', code: 'UDR', name: 'Maharana Pratap Airport' },
  { city: 'Dehradun', code: 'DED', name: 'Jolly Grant Airport' },
  { city: 'Madurai', code: 'IXM', name: 'Madurai Airport' },
];

const airlines = [
  { name: 'IndiGo', code: '6E' },
  { name: 'Air India', code: 'AI' },
  { name: 'SpiceJet', code: 'SG' },
  { name: 'Vistara', code: 'UK' },
  { name: 'Go First', code: 'G8' },
  { name: 'AirAsia India', code: 'I5' },
  { name: 'Akasa Air', code: 'QP' },
];

// Generate realistic flight times
const generateFlightTime = (baseHour) => {
  const now = new Date();
  now.setHours(baseHour, Math.floor(Math.random() * 4) * 15, 0, 0);
  now.setDate(now.getDate() + Math.floor(Math.random() * 7) + 1);
  return now;
};

// Calculate flight duration based on distance (approximate)
const getFlightDuration = (from, to) => {
  const distances = {
    'DEL-BOM': 120, 'DEL-BLR': 150, 'DEL-MAA': 165, 'DEL-CCU': 120,
    'DEL-HYD': 130, 'DEL-GOI': 135, 'DEL-COK': 180, 'DEL-GAU': 150,
    'BOM-BLR': 90, 'BOM-MAA': 105, 'BOM-CCU': 150, 'BOM-HYD': 75,
    'BOM-GOI': 60, 'BOM-COK': 105, 'BLR-MAA': 45, 'BLR-CCU': 150,
    'BLR-HYD': 60, 'MAA-CCU': 120, 'MAA-HYD': 75, 'CCU-HYD': 120,
  };
  
  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;
  return (distances[key1] || distances[key2] || 90 + Math.floor(Math.random() * 60));
};

// Generate price based on route popularity and distance
const getBasePrice = (from, to) => {
  const premiumRoutes = ['DEL-BOM', 'BOM-DEL', 'DEL-BLR', 'BLR-DEL', 'BOM-BLR', 'BLR-BOM'];
  const key = `${from}-${to}`;
  
  if (premiumRoutes.includes(key)) {
    return 2800 + Math.floor(Math.random() * 400);
  }
  return 2000 + Math.floor(Math.random() * 1000);
};

// Major routes to generate
const majorRoutes = [
  // Delhi connections
  ['DEL', 'BOM'], ['DEL', 'BLR'], ['DEL', 'MAA'], ['DEL', 'CCU'], ['DEL', 'HYD'],
  ['DEL', 'AMD'], ['DEL', 'PNQ'], ['DEL', 'GOI'], ['DEL', 'JAI'], ['DEL', 'LKO'],
  ['DEL', 'COK'], ['DEL', 'GAU'], ['DEL', 'BBI'], ['DEL', 'PAT'], ['DEL', 'IXC'],
  ['DEL', 'SXR'], ['DEL', 'ATQ'], ['DEL', 'VNS'], ['DEL', 'DED'], ['DEL', 'IDR'],
  
  // Mumbai connections
  ['BOM', 'BLR'], ['BOM', 'MAA'], ['BOM', 'CCU'], ['BOM', 'HYD'], ['BOM', 'AMD'],
  ['BOM', 'PNQ'], ['BOM', 'GOI'], ['BOM', 'JAI'], ['BOM', 'COK'], ['BOM', 'GAU'],
  ['BOM', 'NAG'], ['BOM', 'IDR'], ['BOM', 'UDR'], ['BOM', 'VTZ'], ['BOM', 'TRV'],
  
  // Bangalore connections
  ['BLR', 'MAA'], ['BLR', 'CCU'], ['BLR', 'HYD'], ['BLR', 'COK'], ['BLR', 'GOI'],
  ['BLR', 'PNQ'], ['BLR', 'AMD'], ['BLR', 'JAI'], ['BLR', 'GAU'], ['BLR', 'TRV'],
  ['BLR', 'IXE'], ['BLR', 'CJB'], ['BLR', 'VTZ'], ['BLR', 'IXM'],
  
  // Chennai connections
  ['MAA', 'CCU'], ['MAA', 'HYD'], ['MAA', 'COK'], ['MAA', 'BBI'], ['MAA', 'TRV'],
  ['MAA', 'CJB'], ['MAA', 'IXM'], ['MAA', 'VTZ'], ['MAA', 'PNQ'],
  
  // Kolkata connections
  ['CCU', 'HYD'], ['CCU', 'GAU'], ['CCU', 'BBI'], ['CCU', 'PAT'], ['CCU', 'IXR'],
  ['CCU', 'RPR'], ['CCU', 'VNS'], ['CCU', 'COK'],
  
  // Hyderabad connections
  ['HYD', 'COK'], ['HYD', 'TRV'], ['HYD', 'VTZ'], ['HYD', 'GOI'], ['HYD', 'PNQ'],
  ['HYD', 'NAG'], ['HYD', 'RPR'],
  
  // Other important routes
  ['GOI', 'COK'], ['JAI', 'GOI'], ['AMD', 'GOI'], ['LKO', 'BLR'], ['PAT', 'BLR'],
  ['SXR', 'JAI'], ['ATQ', 'BOM'], ['IXC', 'BOM'], ['VNS', 'BLR'], ['GAU', 'COK'],
];

const generateFlights = () => {
  const flights = [];
  let flightCounter = 1001;
  
  majorRoutes.forEach(([fromCode, toCode]) => {
    const fromAirport = airports.find(a => a.code === fromCode);
    const toAirport = airports.find(a => a.code === toCode);
    
    if (!fromAirport || !toAirport) return;
    
    // Generate 2-4 flights per route with different airlines
    const numFlights = 2 + Math.floor(Math.random() * 3);
    const usedAirlines = new Set();
    
    for (let i = 0; i < numFlights; i++) {
      let airline;
      do {
        airline = airlines[Math.floor(Math.random() * airlines.length)];
      } while (usedAirlines.has(airline.code) && usedAirlines.size < airlines.length);
      usedAirlines.add(airline.code);
      
      const baseHour = 6 + Math.floor(Math.random() * 14); // 6 AM to 8 PM
      const departureTime = generateFlightTime(baseHour);
      const duration = getFlightDuration(fromCode, toCode);
      const arrivalTime = new Date(departureTime.getTime() + duration * 60000);
      const basePrice = getBasePrice(fromCode, toCode);
      
      // Forward flight
      flights.push({
        flightId: `${airline.code}${flightCounter++}`,
        airline: airline.name,
        departureCity: fromAirport.city,
        arrivalCity: toAirport.city,
        departureTime,
        arrivalTime,
        basePrice,
        currentPrice: basePrice,
        surgePercent: 0,
        seatsAvailable: 30 + Math.floor(Math.random() * 120),
        bookingAttempts: [],
      });
      
      // Return flight (different time)
      const returnBaseHour = 6 + Math.floor(Math.random() * 14);
      const returnDepartureTime = generateFlightTime(returnBaseHour);
      const returnArrivalTime = new Date(returnDepartureTime.getTime() + duration * 60000);
      const returnBasePrice = getBasePrice(toCode, fromCode);
      
      flights.push({
        flightId: `${airline.code}${flightCounter++}`,
        airline: airline.name,
        departureCity: toAirport.city,
        arrivalCity: fromAirport.city,
        departureTime: returnDepartureTime,
        arrivalTime: returnArrivalTime,
        basePrice: returnBasePrice,
        currentPrice: returnBasePrice,
        surgePercent: 0,
        seatsAvailable: 30 + Math.floor(Math.random() * 120),
        bookingAttempts: [],
      });
    }
  });
  
  return flights;
};

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await Flight.deleteMany({});
    await Wallet.deleteMany({});
    console.log('Cleared existing data');

    // Generate and insert flights
    const flights = generateFlights();
    await Flight.insertMany(flights);
    console.log(`✅ Seeded ${flights.length} flights across ${majorRoutes.length} routes`);

    // Create wallet with ₹50,000
    await Wallet.create({ balance: 50000, transactions: [] });
    console.log('✅ Created wallet with ₹50,000 balance');

    // Print summary
    const cities = [...new Set(flights.map(f => f.departureCity))];
    console.log(`\n📍 Cities covered: ${cities.length}`);
    console.log(`✈️  Airlines: ${airlines.map(a => a.name).join(', ')}`);
    console.log(`🛫 Total routes: ${majorRoutes.length * 2} (both directions)`);
    
    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDB();
