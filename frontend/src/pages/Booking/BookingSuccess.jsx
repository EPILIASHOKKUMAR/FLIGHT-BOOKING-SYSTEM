import { Link } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext'
import { formatCurrency } from '../../utils/currency'
import { formatDate } from '../../utils/formatDate'
import { downloadTicket } from '../../services/bookingService'

export default function BookingSuccess() {
  const { currentBooking } = useBooking()

  if (!currentBooking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-32 left-10 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[120px]"></div>
        </div>
        <div className="relative z-10 max-w-md mx-auto text-center py-20 px-4 animate-fadeInUp">
          <div className="w-20 h-20 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">No booking found</h2>
          <p className="text-gray-300 mb-6">Start by searching for flights</p>
          <Link to="/flights" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg">
            Search Flights
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </Link>
        </div>
      </div>
    )
  }

  const { pnr, flight, passenger, amount, bookedAt } = currentBooking

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-32 left-10 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 animate-fadeInUp">
        {/* Success Animation */}
        <div className="text-center mb-10">
          <div className="relative inline-block">
            <div className="absolute inset-0 w-24 h-24 bg-emerald-500/20 rounded-full animate-ping"></div>
            <div className="relative w-24 h-24 bg-emerald-500 rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-emerald-500/40">
              <svg className="w-12 h-12 text-white animate-scaleIn" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mt-6 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-300">Your flight has been booked successfully</p>
        </div>

        {/* PNR Card */}
        <div className="relative mb-8">
          <div className="absolute -inset-1 bg-blue-500 rounded-3xl blur-lg opacity-30"></div>
          <div className="relative bg-blue-600 rounded-3xl p-8 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/30 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400/30 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            <div className="relative">
              <p className="text-blue-100 text-sm mb-2">Your PNR Number</p>
              <p className="text-4xl font-mono font-bold tracking-widest text-white mb-3">{pnr}</p>
              <div className="inline-flex items-center gap-2 bg-blue-400/30 px-4 py-2 rounded-full text-sm text-blue-50">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Save this for future reference
              </div>
            </div>
          </div>
        </div>

        {/* Booking Details Card */}
        <div className="relative mb-8">
          <div className="absolute -inset-0.5 bg-blue-500/20 rounded-2xl blur"></div>
          <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl">
            {/* Flight Info */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-lg">{flight.airline}</p>
                  <p className="text-gray-500">{flight.flightId}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-semibold border border-emerald-200">Confirmed</span>
              </div>
              
              <div className="flex items-center gap-3 mt-4 text-gray-600 bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl">
                <span className="font-medium text-gray-900">{flight.departure}</span>
                <div className="flex-1 flex items-center gap-2">
                  <div className="h-[2px] flex-1 bg-blue-500 rounded-full"></div>
                  <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                  </svg>
                  <div className="h-[2px] flex-1 bg-blue-500 rounded-full"></div>
                </div>
                <span className="font-medium text-gray-900">{flight.arrival}</span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="p-6 space-y-4">
              {[
                { label: 'Passenger', value: passenger.name, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                { label: 'Email', value: passenger.email, icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
                { label: 'Booked On', value: formatDate(bookedAt), icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                    {item.label}
                  </span>
                  <span className="text-gray-900 font-medium">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Amount Paid */}
            <div className="p-6 bg-emerald-50 border-t border-emerald-100">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Amount Paid
                </span>
                <span className="text-2xl font-bold text-emerald-600">{formatCurrency(amount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <button onClick={() => window.open(downloadTicket(pnr), '_blank')} className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-3 transition-all shadow-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Download E-Ticket (PDF)
          </button>

          <div className="grid grid-cols-2 gap-4">
            <Link to="/history" className="bg-white border border-gray-200 py-3 rounded-xl text-gray-700 font-medium text-center flex items-center justify-center gap-2 hover:bg-gray-50 transition-all shadow-md">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              My Bookings
            </Link>
            <Link to="/flights" className="bg-white border border-gray-200 py-3 rounded-xl text-gray-700 font-medium text-center flex items-center justify-center gap-2 hover:bg-gray-50 transition-all shadow-md">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
              Book Another
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
