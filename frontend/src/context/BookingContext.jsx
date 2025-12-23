import { createContext, useContext, useState } from 'react'

const BookingContext = createContext()

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([])
  const [currentBooking, setCurrentBooking] = useState(null)

  const addBooking = (booking) => {
    setBookings((prev) => [...prev, booking])
    setCurrentBooking(booking)
  }

  return (
    <BookingContext.Provider value={{ bookings, currentBooking, addBooking, setCurrentBooking }}>
      {children}
    </BookingContext.Provider>
  )
}

export const useBooking = () => useContext(BookingContext)
