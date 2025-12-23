import { useState, useEffect } from 'react'
import { formatCurrency } from '../../utils/currency'
import { formatDate } from '../../utils/formatDate'
import { Link } from 'react-router-dom'
import { getBookings, downloadTicket } from '../../services/bookingService'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function BookingHistory() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchBookings = async () => {
      try { setBookings(await getBookings()) }
      catch { setError('Failed to load bookings') }
      finally { setLoading(false) }
    }
    fetchBookings()
  }, [])

  if (loading) return <Loader text="Loading your bookings..." />
  if (error) return <ErrorMessage message={error} />

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
        <div className="max-w-md mx-auto text-center py-20">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No bookings yet</h2>
          <p className="text-slate-400 mb-6">Your booking history will appear here</p>
          <Link to="/flights" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all">
            Book Your First Flight
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-28 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">My Bookings</h1>
            <p className="text-slate-400 text-sm">{bookings.length} booking{bookings.length > 1 ? 's' : ''}</p>
          </div>
          <Link to="/flights" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            New Booking
          </Link>
        </div>

        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.pnr} className="bg-white rounded-xl overflow-hidden shadow-lg">
              {/* Header */}
              <div className="bg-blue-600 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                  </div>
                  <div>
                    <p className="font-medium text-white">{booking.airline}</p>
                    <p className="text-xs text-blue-200">{booking.route}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-blue-200">PNR</p>
                  <p className="font-mono font-bold text-white">{booking.pnr}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Passenger</p>
                    <p className="font-medium text-slate-800">{booking.passengerName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Booked On</p>
                    <p className="font-medium text-slate-800">{formatDate(booking.bookingDate)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Amount</p>
                    <p className="font-bold text-blue-600">{formatCurrency(booking.pricePaid)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-1">Status</p>
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded font-medium">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Confirmed
                    </span>
                  </div>
                </div>

                <button onClick={() => window.open(downloadTicket(booking.pnr), '_blank')} 
                  className="w-full bg-blue-600 hover:bg-blue-700 py-2.5 rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-all">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Download E-Ticket
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-6 bg-white rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Spent</p>
              <p className="text-xl font-bold text-slate-800">{formatCurrency(bookings.reduce((sum, b) => sum + b.pricePaid, 0))}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Total Flights</p>
            <p className="text-xl font-bold text-blue-600">{bookings.length}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
