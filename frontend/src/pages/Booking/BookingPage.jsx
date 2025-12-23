import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ErrorMessage from '../../components/common/ErrorMessage'
import Loader from '../../components/common/Loader'
import { useWallet } from '../../context/WalletContext'
import { useBooking } from '../../context/BookingContext'
import { useFlight } from '../../context/FlightContext'
import { getFlightById } from '../../services/flightService'
import { createBooking } from '../../services/bookingService'
import { formatTime } from '../../utils/formatDate'
import { formatCurrency } from '../../utils/currency'

export default function BookingPage() {
  const { flightId } = useParams()
  const navigate = useNavigate()
  const { balance, setBalance } = useWallet()
  const { addBooking } = useBooking()
  const { selectedFlight, setSelectedFlight } = useFlight()
  const [loading, setLoading] = useState(true)
  const [booking, setBookingState] = useState(false)
  const [error, setError] = useState(null)
  const [passenger, setPassenger] = useState({ name: '', email: '', phone: '', age: '' })

  useEffect(() => {
    const fetchFlight = async () => {
      try { setSelectedFlight(await getFlightById(flightId)) }
      catch { setError('Failed to load flight details') }
      finally { setLoading(false) }
    }
    fetchFlight()
  }, [flightId, setSelectedFlight])

  const handleChange = (e) => setPassenger({ ...passenger, [e.target.name]: e.target.value })

  const handleBooking = async (e) => {
    e.preventDefault()
    if (!selectedFlight) return
    setBookingState(true)
    setError(null)
    try {
      const response = await createBooking({
        flightId: selectedFlight.id, passengerName: passenger.name,
        passengerEmail: passenger.email, passengerPhone: passenger.phone, passengerAge: parseInt(passenger.age),
      })
      setBalance(response.walletBalance)
      addBooking({ pnr: response.booking.pnr, flight: selectedFlight, passenger, amount: response.booking.pricePaid, bookedAt: response.booking.bookingDate })
      navigate('/booking/success')
    } catch (err) { setError(err.response?.data?.message || 'Booking failed.') }
    finally { setBookingState(false) }
  }

  const getDuration = () => {
    if (!selectedFlight) return ''
    const diff = Math.round((new Date(selectedFlight.arrivalTime) - new Date(selectedFlight.departureTime)) / 60000)
    return `${Math.floor(diff / 60)}h ${diff % 60}m`
  }

  if (loading) return <Loader text="Loading flight details..." />
  if (!selectedFlight) return <ErrorMessage message="Flight not found" />

  const surgeAmount = selectedFlight.surgePercent > 0 ? Math.round(selectedFlight.basePrice * selectedFlight.surgePercent / 100) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-28 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Complete Your <span className="text-blue-400">Booking</span></h1>
          <p className="text-slate-400">Review flight details and enter passenger information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Flight Details */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-blue-600 px-6 py-4">
                <h2 className="text-white font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                  Flight Details
                </h2>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-slate-800">{selectedFlight.airline}</p>
                    <p className="text-slate-500">{selectedFlight.flightId}</p>
                  </div>
                  {selectedFlight.surgePercent > 0 && (
                    <span className="ml-auto bg-orange-100 text-orange-600 text-xs px-3 py-1 rounded-full font-semibold">Surge +{selectedFlight.surgePercent}%</span>
                  )}
                </div>
                <div className="flex items-center justify-between py-5 px-4 bg-slate-100 rounded-xl">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-800">{formatTime(selectedFlight.departureTime)}</p>
                    <p className="text-slate-600 font-medium mt-1">{selectedFlight.departure}</p>
                  </div>
                  <div className="flex-1 px-6">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <div className="flex-1 h-[3px] bg-gradient-to-r from-blue-600 to-blue-400 mx-2 relative">
                        <svg className="w-5 h-5 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-100 px-1" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                      </div>
                      <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                    </div>
                    <p className="text-center text-sm text-slate-500 mt-2">{getDuration()} • Non-stop</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-800">{formatTime(selectedFlight.arrivalTime)}</p>
                    <p className="text-slate-600 font-medium mt-1">{selectedFlight.arrival}</p>
                  </div>
                </div>
              </div>
            </div>

            {error && <ErrorMessage message={error} />}

            {/* Passenger Form */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-slate-100 border-b border-slate-200 px-6 py-4">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  Passenger Details
                </h2>
              </div>
              <form onSubmit={handleBooking} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Full Name (as per ID)</label>
                  <input name="name" value={passenger.name} onChange={handleChange} placeholder="Enter your full name" className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Email Address</label>
                  <input name="email" type="email" value={passenger.email} onChange={handleChange} placeholder="your@email.com" className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Phone Number</label>
                    <input name="phone" value={passenger.phone} onChange={handleChange} placeholder="10-digit number" className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" required pattern="[0-9]{10}" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase">Age</label>
                    <input name="age" type="number" value={passenger.age} onChange={handleChange} placeholder="Age" className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl py-3 px-4 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" required min="1" max="120" />
                  </div>
                </div>
                <button type="submit" disabled={booking || balance < selectedFlight.price} className="w-full bg-emerald-500 hover:bg-emerald-600 py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg">
                  {booking ? (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Processing...</>) : (<>Pay {formatCurrency(selectedFlight.price)} & Confirm</>)}
                </button>
              </form>
            </div>
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl sticky top-28">
              <div className="bg-slate-100 border-b border-slate-200 px-6 py-4">
                <h2 className="font-semibold text-slate-800">Price Summary</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-slate-600"><span>Base Fare</span><span className="text-slate-800 font-medium">{formatCurrency(selectedFlight.basePrice)}</span></div>
                {selectedFlight.surgePercent > 0 && (<div className="flex justify-between text-orange-600"><span>Surge (+{selectedFlight.surgePercent}%)</span><span className="font-medium">+{formatCurrency(surgeAmount)}</span></div>)}
                <div className="flex justify-between text-slate-600"><span>Convenience Fee</span><span className="text-emerald-600 font-medium">FREE</span></div>
                <hr className="border-slate-200" />
                <div className="flex justify-between text-xl font-bold"><span className="text-slate-800">Total</span><span className="text-blue-600">{formatCurrency(selectedFlight.price)}</span></div>
                <div className={`mt-4 p-4 rounded-xl ${balance >= selectedFlight.price ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Wallet Balance</span>
                    <span className={`font-bold ${balance >= selectedFlight.price ? 'text-emerald-600' : 'text-red-600'}`}>{formatCurrency(balance)}</span>
                  </div>
                  {balance < selectedFlight.price && <p className="text-xs text-red-600 mt-2">Insufficient balance. Please add funds.</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
