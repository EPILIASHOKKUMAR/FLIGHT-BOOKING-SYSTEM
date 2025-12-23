import { createContext, useContext, useState } from 'react'

const FlightContext = createContext()

export function FlightProvider({ children }) {
  const [flights, setFlights] = useState([])
  const [selectedFlight, setSelectedFlight] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const value = {
    flights,
    setFlights,
    selectedFlight,
    setSelectedFlight,
    loading,
    setLoading,
    error,
    setError,
  }

  return <FlightContext.Provider value={value}>{children}</FlightContext.Provider>
}

export const useFlight = () => useContext(FlightContext)
