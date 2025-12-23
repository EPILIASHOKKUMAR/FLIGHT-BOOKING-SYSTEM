import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home/Home'
import FlightSearch from '../pages/Flights/FlightSearch'
import BookingPage from '../pages/Booking/BookingPage'
import BookingSuccess from '../pages/Booking/BookingSuccess'
import Wallet from '../pages/Wallet/Wallet'
import BookingHistory from '../pages/History/BookingHistory'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/flights" element={<FlightSearch />} />
      <Route path="/booking/:flightId" element={<BookingPage />} />
      <Route path="/booking/success" element={<BookingSuccess />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/history" element={<BookingHistory />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}
