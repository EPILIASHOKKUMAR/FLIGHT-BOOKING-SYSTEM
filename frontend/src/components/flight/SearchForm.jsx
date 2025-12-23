import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'

const cities = [
  { city: 'Delhi', code: 'DEL' }, { city: 'Mumbai', code: 'BOM' }, { city: 'Bangalore', code: 'BLR' },
  { city: 'Chennai', code: 'MAA' }, { city: 'Kolkata', code: 'CCU' }, { city: 'Hyderabad', code: 'HYD' },
  { city: 'Ahmedabad', code: 'AMD' }, { city: 'Pune', code: 'PNQ' }, { city: 'Goa', code: 'GOI' },
  { city: 'Jaipur', code: 'JAI' }, { city: 'Lucknow', code: 'LKO' }, { city: 'Kochi', code: 'COK' },
]

export default function SearchForm({ onSearch }) {
  const [searchParams] = useSearchParams()
  const [departure, setDeparture] = useState(searchParams.get('departure') || '')
  const [arrival, setArrival] = useState(searchParams.get('arrival') || '')
  const [isSearching, setIsSearching] = useState(false)
  const [showFromDropdown, setShowFromDropdown] = useState(false)
  const [showToDropdown, setShowToDropdown] = useState(false)
  const fromRef = useRef(null)
  const toRef = useRef(null)

  const filteredFromCities = cities.filter(c => c.city.toLowerCase().includes(departure.toLowerCase())).slice(0, 6)
  const filteredToCities = cities.filter(c => c.city.toLowerCase().includes(arrival.toLowerCase())).slice(0, 6)

  useEffect(() => {
    if (searchParams.get('departure') && searchParams.get('arrival')) {
      handleSubmit(null, searchParams.get('departure'), searchParams.get('arrival'))
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (fromRef.current && !fromRef.current.contains(e.target)) setShowFromDropdown(false)
      if (toRef.current && !toRef.current.contains(e.target)) setShowToDropdown(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = async (e, dep = departure, arr = arrival) => {
    if (e) e.preventDefault()
    if (!dep || !arr) return
    setIsSearching(true)
    await onSearch({ departure: dep, arrival: arr })
    setIsSearching(false)
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Search Flights</h2>
          <p className="text-slate-500 text-sm">Find the best deals across {cities.length} cities</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-9 gap-4 items-end">
          {/* From */}
          <div className="md:col-span-4 relative" ref={fromRef}>
            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">From</label>
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <input type="text" placeholder="Departure city" value={departure}
                onChange={(e) => { setDeparture(e.target.value); setShowFromDropdown(true) }}
                onFocus={() => setShowFromDropdown(true)} autoComplete="off"
                className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
            </div>
            {showFromDropdown && filteredFromCities.length > 0 && (
              <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                {filteredFromCities.map((city) => (
                  <div key={city.code} onClick={() => { setDeparture(city.city); setShowFromDropdown(false) }}
                    className="px-4 py-3 hover:bg-blue-50 cursor-pointer flex items-center justify-between border-b border-slate-100 last:border-0">
                    <span className="text-slate-800 font-medium">{city.city}</span>
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded">{city.code}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Swap */}
          <div className="md:col-span-1 flex justify-center">
            <button type="button" onClick={() => { const t = departure; setDeparture(arrival); setArrival(t) }}
              className="w-10 h-10 bg-slate-100 hover:bg-blue-600 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-all duration-300 border border-slate-200 hover:border-blue-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
            </button>
          </div>

          {/* To */}
          <div className="md:col-span-4 relative" ref={toRef}>
            <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">To</label>
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <input type="text" placeholder="Arrival city" value={arrival}
                onChange={(e) => { setArrival(e.target.value); setShowToDropdown(true) }}
                onFocus={() => setShowToDropdown(true)} autoComplete="off"
                className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
            </div>
            {showToDropdown && filteredToCities.length > 0 && (
              <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                {filteredToCities.map((city) => (
                  <div key={city.code} onClick={() => { setArrival(city.city); setShowToDropdown(false) }}
                    className="px-4 py-3 hover:bg-blue-50 cursor-pointer flex items-center justify-between border-b border-slate-100 last:border-0">
                    <span className="text-slate-800 font-medium">{city.city}</span>
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded">{city.code}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search Button - Always blue, only works after typing cities */}
        <button 
          type="submit" 
          disabled={isSearching || !departure || !arrival}
          style={{ backgroundColor: '#2563eb', color: 'white' }}
          className="w-full mt-5 py-4 rounded-xl flex items-center justify-center gap-3 font-semibold text-lg transition-all hover:bg-blue-700 disabled:cursor-not-allowed">
          {isSearching ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Searching...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Flights
            </>
          )}
        </button>
      </form>
    </div>
  )
}
