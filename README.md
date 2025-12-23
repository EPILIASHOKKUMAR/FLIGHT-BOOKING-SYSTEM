# ✈️ SkyBook - Flight Booking System

A production-ready full-stack flight booking application with dynamic surge pricing, wallet system, and PDF ticket generation.

## 🎯 Features

### Core Requirements (All Implemented ✅)

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **Flight Search Module** | ✅ | Database-driven with 200+ flights seeded in MongoDB |
| **Dynamic Pricing Engine** | ✅ | 10% surge after 3 booking attempts in 5 minutes, resets after 10 minutes |
| **Wallet System** | ✅ | ₹50,000 default balance, deduction on booking, insufficient balance validation |
| **PDF Ticket Generation** | ✅ | Downloadable PDF with passenger name, airline, flight ID, route, price, date, PNR |
| **Booking History** | ✅ | Complete history with flight details, amount paid, date, PNR, re-download button |

### Bonus Features (All Implemented ✅)
- ✅ Sorting & filtering flights by price, airline, time
- ✅ Surge pricing countdown timer (shows when price resets)
- ✅ Responsive UI with TailwindCSS (violet + amber/orange theme)
- ✅ Search by departure/arrival cities
- ✅ Transaction history in wallet
- ✅ Statistics API endpoint
- ✅ Clean and meaningful project structure

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- TailwindCSS
- React Router DOM v6
- Axios
- Context API (State Management)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- PDFKit (PDF generation)

## 📁 Project Structure

```
flight-booking-system/
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Feature-based pages
│   │   ├── context/       # Global state (Wallet, Booking, Flight)
│   │   ├── services/      # API layer
│   │   ├── utils/         # Helper functions
│   │   └── hooks/         # Custom hooks
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── models/        # Mongoose schemas (Flight, Booking, Wallet)
│   │   ├── controllers/   # Business logic
│   │   ├── routes/        # API endpoints
│   │   └── utils/         # Surge pricing, PDF generator, PNR generator
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🚀 Setup & Run Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account or local MongoDB

### 1. Clone Repository
```bash
git clone <repository-url>
cd flight-booking-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/flight_booking
```

Seed database & start server:
```bash
npm run seed    # Seeds 200+ flights + ₹50,000 wallet
npm run dev     # Starts server on port 5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev     # Starts on port 5173
```

### 4. Access Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api

## 📡 API Endpoints

### Flights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flights` | Get all flights (returns 10 per search) |
| GET | `/api/flights/search?departure=Delhi&arrival=Mumbai` | Search flights by cities |
| GET | `/api/flights/:id` | Get flight by ID (triggers surge tracking) |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create new booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/:pnr` | Get booking by PNR |
| GET | `/api/bookings/:pnr/ticket` | Download PDF ticket |

### Wallet
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/wallet` | Get wallet balance & recent transactions |
| POST | `/api/wallet/add` | Add funds to wallet |
| POST | `/api/wallet/deduct` | Deduct funds from wallet |
| GET | `/api/wallet/transactions` | Get full transaction history |

### Statistics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Get dashboard statistics |
| GET | `/api/health` | Health check |

## 💰 Dynamic Pricing Logic

```javascript
// Surge Pricing Rules:
IF (booking_attempts >= 3 within 5 minutes)
  THEN price = base_price + 10%
  
IF (no_activity for 10 minutes)
  THEN price = base_price (reset to original)

// Price Range: ₹2,000 - ₹3,200
```

## 🎫 PDF Ticket Contents
- ✅ Passenger Name
- ✅ Airline & Flight ID
- ✅ Route (Departure → Arrival)
- ✅ Base Price
- ✅ Surge Amount (if applicable)
- ✅ Final Price Paid
- ✅ Booking Date & Time
- ✅ Unique PNR (6-character alphanumeric)

## 🧪 Testing the Application

1. **Search Flights**: Enter "Delhi" → "Mumbai" and click Search
2. **Test Surge Pricing**: Click "Book Now" on same flight 3+ times within 5 minutes
3. **Book Flight**: Fill passenger details (name, email, phone, age) and confirm
4. **Check Wallet**: Balance should decrease by flight price
5. **Download Ticket**: Get PDF ticket with all booking details
6. **View History**: See all past bookings with re-download option
7. **Insufficient Balance**: Try booking when wallet balance is low

## 🎨 UI Theme
- **Background**: Violet-950 (dark purple)
- **Accents**: Amber-500 to Orange-500 gradient
- **Payment Buttons**: Emerald-500 to Green-500 gradient
- **Responsive**: Works on desktop, tablet, and mobile

## 📊 Database Schema

### Flight
```javascript
{
  flightId: String,      // e.g., "6E1001"
  airline: String,       // e.g., "IndiGo"
  departureCity: String,
  arrivalCity: String,
  departureTime: Date,
  arrivalTime: Date,
  basePrice: Number,     // ₹2,000 - ₹3,000
  currentPrice: Number,
  surgePercent: Number,
  seatsAvailable: Number,
  bookingAttempts: [{ timestamp: Date }]
}
```

### Booking
```javascript
{
  pnr: String,           // Unique 6-char code
  flightId: ObjectId,
  passengerName: String,
  passengerEmail: String,
  passengerPhone: String,
  passengerAge: Number,
  airline: String,
  route: String,
  basePrice: Number,
  surgePercent: Number,
  pricePaid: Number,
  bookingDate: Date
}
```

### Wallet
```javascript
{
  balance: Number,       // Default: 50,000
  transactions: [{
    type: 'credit' | 'debit',
    amount: Number,
    description: String,
    timestamp: Date
  }]
}
```

## 👨‍💻 Author

Built for **XTechon Full-Stack Developer Technical Assignment**

---

**Note**: This is a demo application. The wallet system simulates payments without real money transactions.
