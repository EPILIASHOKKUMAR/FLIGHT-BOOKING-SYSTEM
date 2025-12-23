import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/currency'
import { formatTime } from '../../utils/formatDate'

export default function FlightCard({ flight }) {
  const { id, airline, departure, arrival, departureTime, arrivalTime, basePrice, price, surgePercent, seatsAvailable, flightId } = flight

  const getDuration = () => {
    const dep = new Date(departureTime)
    const arr = new Date(arrivalTime)
    const diff = Math.round((arr - dep) / (1000 * 60))
    return `${Math.floor(diff / 60)}h ${diff % 60}m`
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Airline */}
        <div className="flex items-center gap-3 lg:w-40">
          <div className="w-11 h-11 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
            </svg>
          </div>
          <div>
            <p className="font-semibold text-slate-800">{airline}</p>
            <p className="text-xs text-slate-500">{flightId}</p>
          </div>
        </div>

        {/* Flight Times */}
        <div className="flex-1 flex items-center justify-center gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-slate-800">{formatTime(departureTime)}</p>
            <p className="text-sm text-slate-500">{departure}</p>
          </div>
          <div className="flex-1 max-w-[140px] px-2">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <div className="flex-1 h-[2px] bg-slate-300 mx-1"></div>
              <svg className="w-4 h-4 text-blue-600 -mx-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
              <div className="flex-1 h-[2px] bg-slate-300 mx-1"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
            </div>
            <p className="text-center text-xs text-slate-500 mt-1">{getDuration()}</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-slate-800">{formatTime(arrivalTime)}</p>
            <p className="text-sm text-slate-500">{arrival}</p>
          </div>
        </div>

        {/* Price & Book */}
        <div className="lg:w-44 flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-2">
          <div className="text-right">
            {surgePercent > 0 && (
              <div className="flex items-center gap-2 justify-end mb-1">
                <span className="text-xs text-slate-400 line-through">{formatCurrency(basePrice)}</span>
                <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded font-medium">+{surgePercent}%</span>
              </div>
            )}
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(price)}</p>
            <p className="text-xs text-slate-500">{seatsAvailable} seats left</p>
          </div>
          <Link to={`/booking/${id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}
