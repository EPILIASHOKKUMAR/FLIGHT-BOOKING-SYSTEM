# Flight Booking Backend

Node.js + Express + MongoDB backend for flight booking system.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- PDFKit (ticket generation)

## Features
- ✈️ Flight search API
- 📈 Dynamic surge pricing (+10% on 3 attempts in 5 min)
- 💰 Wallet system (₹50,000 default)
- 🎟️ Booking with PNR generation
- 📄 PDF ticket download

## Setup

```bash
cd backend
npm install
```

## Configure MongoDB
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/flight_booking
```

## Seed Database
```bash
npm run seed
```

## Run Server
```bash
npm run dev
```

## API Endpoints

### Flights
- `GET /api/flights` - All flights
- `GET /api/flights/search?departure=DEL&arrival=BOM` - Search
- `GET /api/flights/:id` - Flight details (triggers surge tracking)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - All bookings
- `GET /api/bookings/:pnr` - Get by PNR
- `GET /api/bookings/:pnr/ticket` - Download PDF ticket

### Wallet
- `GET /api/wallet` - Get balance
- `POST /api/wallet/add` - Add funds
- `POST /api/wallet/deduct` - Deduct funds

## Surge Pricing Logic
- 3+ booking attempts in 5 minutes → +10% price
- Price resets after 10 minutes of no activity
