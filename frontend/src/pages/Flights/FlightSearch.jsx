import { useState } from 'react'
import SearchForm from '../../components/flight/SearchForm'
import FlightList from './FlightList'
import Loader from '../../components/common/Loader'
import ErrorMessage from '../../components/common/ErrorMessage'
import { useFlight } from '../../context/FlightContext'
import { searchFlights } from '../../services/flightService'

export default function FlightSearch() {
  const { flights, setFlights, loading, setLoading, error, setError } = useFlight()
  const [sortBy, setSortBy] = useState('price')
  const [searched, setSearched] = useState(false)
  const [searchRoute, setSearchRoute] = useState({ from: '', to: '' })

  const handleSearch = async (params) => {
    setLoading(true)
    setError(null)
    setSearched(true)
    setSearchRoute({ from: params.departure, to: params.arrival })
    try {
      const data = await searchFlights(params.departure, params.arrival, params.date)
      setFlights(data)
    } catch {
      setError('No flights found for this route. Try different cities.')
      setFlights([])
    } finally {
      setLoading(false)
    }
  }

  const sortedFlights = [...flights].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price
    if (sortBy === 'duration') return (new Date(a.arrivalTime) - new Date(a.departureTime)) - (new Date(b.arrivalTime) - new Date(b.departureTime))
    if (sortBy === 'departure') return new Date(a.departureTime) - new Date(b.departureTime)
    return 0
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <SearchForm onSearch={handleSearch} />
        
        {error && <ErrorMessage message={error} />}
        {loading && <Loader text="Finding best flights for you..." />}
        
        {!loading && flights.length > 0 && (
          <div>
            {/* Results Header */}
            <div className="bg-white rounded-xl p-4 mb-5 shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{searchRoute.from} → {searchRoute.to}</h3>
                  <p className="text-slate-500 text-sm">{flights.length} flights found</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Sort by:</span>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  {[{ value: 'price', label: 'Price' }, { value: 'duration', label: 'Duration' }, { value: 'departure', label: 'Time' }].map((option) => (
                    <button key={option.value} onClick={() => setSortBy(option.value)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${sortBy === option.value ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-800'}`}>
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <FlightList flights={sortedFlights} />
          </div>
        )}
        
        {!loading && searched && flights.length === 0 && !error && (
          <div className="bg-white rounded-xl p-12 text-center shadow-lg">
            <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">No flights found</h3>
            <p className="text-slate-500 text-sm">Try searching for different cities</p>
          </div>
        )}

        {!loading && !searched && (
          <div className="bg-white rounded-xl p-12 text-center shadow-lg">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Search for flights</h3>
            <p className="text-slate-500 text-sm">Enter departure and arrival cities above</p>
          </div>
        )}
      </div>
    </div>
  )
}
