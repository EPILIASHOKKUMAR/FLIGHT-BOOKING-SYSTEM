import { Link, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'

const cities = [
  { city: 'Delhi', code: 'DEL' }, { city: 'Mumbai', code: 'BOM' }, { city: 'Bangalore', code: 'BLR' },
  { city: 'Chennai', code: 'MAA' }, { city: 'Kolkata', code: 'CCU' }, { city: 'Hyderabad', code: 'HYD' },
  { city: 'Ahmedabad', code: 'AMD' }, { city: 'Pune', code: 'PNQ' }, { city: 'Goa', code: 'GOI' },
  { city: 'Jaipur', code: 'JAI' }, { city: 'Lucknow', code: 'LKO' }, { city: 'Kochi', code: 'COK' },
]

export default function Home() {
  const navigate = useNavigate()
  const [departure, setDeparture] = useState('')
  const [arrival, setArrival] = useState('')
  const [showFromDropdown, setShowFromDropdown] = useState(false)
  const [showToDropdown, setShowToDropdown] = useState(false)
  const fromRef = useRef(null)
  const toRef = useRef(null)

  const filteredFromCities = cities.filter(c => c.city.toLowerCase().includes(departure.toLowerCase())).slice(0, 5)
  const filteredToCities = cities.filter(c => c.city.toLowerCase().includes(arrival.toLowerCase())).slice(0, 5)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (fromRef.current && !fromRef.current.contains(e.target)) setShowFromDropdown(false)
      if (toRef.current && !toRef.current.contains(e.target)) setShowToDropdown(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = () => {
    if (departure && arrival) navigate(`/flights?departure=${departure}&arrival=${arrival}`)
  }

  const popularRoutes = [
    { from: 'Delhi', to: 'Mumbai', price: '2,499', time: '2h 10m' },
    { from: 'Bangalore', to: 'Delhi', price: '2,899', time: '2h 45m' },
    { from: 'Mumbai', to: 'Goa', price: '2,199', time: '1h 15m' },
    { from: 'Chennai', to: 'Kolkata', price: '3,299', time: '2h 30m' },
  ]

  const features = [
    { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Secure Booking', desc: '100% secure payment' },
    { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Instant Confirmation', desc: 'Get e-ticket instantly' },
    { icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', title: 'Easy Payments', desc: 'Wallet & card payments' },
    { icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: '24/7 Support', desc: 'Round the clock help' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[150px]"></div>
        </div>

        <div className="relative z-10 min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Side - Hero Content & Search */}
              <div className="order-2 lg:order-1">
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-6">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-blue-100 text-sm font-medium">Trusted by 50,000+ travelers</span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                    Book Your Flight<br />
                    <span className="text-blue-400">In Minutes</span>
                  </h1>
                  <p className="text-lg text-slate-300 max-w-md">
                    Compare prices from top airlines and book domestic flights across India
                  </p>
                </div>

                {/* Search Box */}
                <div className="bg-white rounded-2xl p-5 shadow-2xl shadow-black/20">
                  <div className="grid grid-cols-1 sm:grid-cols-9 gap-3 items-end">
                    {/* From */}
                    <div className="sm:col-span-4 relative" ref={fromRef}>
                      <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">From</label>
                      <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        <input type="text" placeholder="Departure city" value={departure}
                          onChange={(e) => { setDeparture(e.target.value); setShowFromDropdown(true) }}
                          onFocus={() => setShowFromDropdown(true)} autoComplete="off"
                          className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl py-3 pl-10 pr-3 text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
                      </div>
                      {showFromDropdown && departure && filteredFromCities.length > 0 && (
                        <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                          {filteredFromCities.map((city) => (
                            <div key={city.code} onClick={() => { setDeparture(city.city); setShowFromDropdown(false) }}
                              className="px-3 py-2.5 hover:bg-blue-50 cursor-pointer flex items-center justify-between border-b border-slate-100 last:border-0">
                              <span className="text-slate-800 font-medium">{city.city}</span>
                              <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{city.code}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Swap */}
                    <div className="sm:col-span-1 flex justify-center">
                      <button onClick={() => { const t = departure; setDeparture(arrival); setArrival(t) }}
                        className="w-9 h-9 bg-slate-100 hover:bg-blue-600 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-all border border-slate-200 hover:border-blue-600">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                      </button>
                    </div>

                    {/* To */}
                    <div className="sm:col-span-4 relative" ref={toRef}>
                      <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">To</label>
                      <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        <input type="text" placeholder="Arrival city" value={arrival}
                          onChange={(e) => { setArrival(e.target.value); setShowToDropdown(true) }}
                          onFocus={() => setShowToDropdown(true)} autoComplete="off"
                          className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl py-3 pl-10 pr-3 text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
                      </div>
                      {showToDropdown && arrival && filteredToCities.length > 0 && (
                        <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                          {filteredToCities.map((city) => (
                            <div key={city.code} onClick={() => { setArrival(city.city); setShowToDropdown(false) }}
                              className="px-3 py-2.5 hover:bg-blue-50 cursor-pointer flex items-center justify-between border-b border-slate-100 last:border-0">
                              <span className="text-slate-800 font-medium">{city.city}</span>
                              <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{city.code}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Search Button - Always blue, only works after typing cities */}
                  <button 
                    onClick={handleSearch} 
                    disabled={!departure || !arrival}
                    style={{ backgroundColor: '#2563eb', color: 'white' }}
                    className="w-full mt-4 py-3.5 rounded-xl flex items-center justify-center gap-2 font-semibold text-lg transition-all hover:bg-blue-700 disabled:cursor-not-allowed">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search Flights
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="flex items-center gap-6 mt-5 text-sm text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    No hidden fees
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Instant confirmation
                  </span>
                </div>
              </div>

              {/* Right Side - Animated Planes */}
              <div className="order-1 lg:order-2 flex justify-center items-center">
                <div className="relative w-80 h-80 sm:w-96 sm:h-96">
                  {/* Single Outer Circle - All 3 planes orbit on this circle */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-blue-400/50"></div>
                  {/* Decorative inner circles */}
                  <div className="absolute inset-10 rounded-full border border-blue-400/20"></div>
                  <div className="absolute inset-20 rounded-full border border-blue-400/10"></div>
                  
                  {/* Center Globe */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-2xl shadow-blue-500/50 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-white text-2xl sm:text-3xl font-bold">30+</p>
                        <p className="text-blue-100 text-xs">Cities</p>
                      </div>
                    </div>
                  </div>

                  <style>{`
                    @keyframes orbitPlane1 {
                      from { transform: rotate(0deg) translateX(155px) rotate(90deg); }
                      to { transform: rotate(360deg) translateX(155px) rotate(90deg); }
                    }
                    @keyframes orbitPlane2 {
                      from { transform: rotate(120deg) translateX(155px) rotate(90deg); }
                      to { transform: rotate(480deg) translateX(155px) rotate(90deg); }
                    }
                    @keyframes orbitPlane3 {
                      from { transform: rotate(240deg) translateX(155px) rotate(90deg); }
                      to { transform: rotate(600deg) translateX(155px) rotate(90deg); }
                    }
                  `}</style>

                  {/* Plane 1 - Orange/Red - On OUTER circle at 0 degrees */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div style={{ animation: 'orbitPlane1 12s linear infinite' }}>
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-400 to-red-500 rounded-full shadow-lg shadow-orange-500/50 flex items-center justify-center">
                        <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Plane 2 - Cyan/Blue - On OUTER circle at 120 degrees */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div style={{ animation: 'orbitPlane2 12s linear infinite' }}>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-500/50 flex items-center justify-center">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Plane 3 - Green/Emerald - On OUTER circle at 240 degrees */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div style={{ animation: 'orbitPlane3 12s linear infinite' }}>
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full shadow-lg shadow-emerald-500/50 flex items-center justify-center">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Floating City Dots */}
                  <div className="absolute top-4 right-16 w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/50"></div>
                  <div className="absolute bottom-8 left-12 w-2.5 h-2.5 bg-pink-400 rounded-full animate-pulse shadow-lg shadow-pink-400/50" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute top-1/3 left-4 w-2 h-2 bg-purple-400 rounded-full animate-pulse shadow-lg shadow-purple-400/50" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute bottom-1/3 right-6 w-2 h-2 bg-cyan-300 rounded-full animate-pulse shadow-lg shadow-cyan-300/50" style={{ animationDelay: '0.7s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="text-center p-5">
                <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
                <p className="text-slate-400 text-xs">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Popular Routes</h2>
              <p className="text-slate-400 text-sm mt-1">Most booked flights this week</p>
            </div>
            <Link to="/flights" className="text-blue-400 hover:text-blue-300 font-medium text-sm flex items-center gap-1">
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularRoutes.map((r, i) => (
              <Link key={i} to={`/flights?departure=${r.from}&arrival=${r.to}`}
                className="bg-white rounded-xl p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-slate-800 font-semibold">
                      {r.from} <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg> {r.to}
                    </div>
                    <p className="text-xs text-slate-500">{r.time}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500">From</span>
                  <span className="text-lg font-bold text-blue-600">₹{r.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-600 rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to Book Your Next Trip?</h2>
            <p className="text-blue-100 mb-6 max-w-md mx-auto">Join thousands of travelers who trust SkyBook</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/flights" className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold transition-all hover:bg-blue-50">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                Search Flights
              </Link>
              <Link to="/wallet" className="inline-flex items-center justify-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:bg-blue-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                Add Money
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
