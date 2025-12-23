# Flight Booking Frontend

Production-ready React frontend for flight booking application.

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- React Router DOM
- Axios
- Context API

## Features
- ✈️ Flight Search with sorting/filtering
- 🔥 Dynamic surge pricing indicator
- 💰 Wallet system (₹50,000 default balance)
- 🎟️ Booking flow with passenger details
- 📄 Booking history with PNR

## Setup

```bash
cd frontend
npm install
npm run dev
```

## Project Structure
```
src/
├── app/          # App entry, routes, layout
├── pages/        # Feature-based pages
├── components/   # Reusable UI components
├── context/      # Global state (Flight, Wallet, Booking)
├── services/     # API layer
├── utils/        # Helper functions
└── hooks/        # Custom hooks
```

## Environment Variables
```
VITE_API_BASE_URL=http://localhost:3000/api
```
