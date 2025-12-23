import api from './api'

export const createBooking = async (bookingData) => {
  const { data } = await api.post('/bookings', bookingData)
  return data
}

export const getBookings = async () => {
  const { data } = await api.get('/bookings')
  return data
}

export const getBookingByPNR = async (pnr) => {
  const { data } = await api.get(`/bookings/${pnr}`)
  return data
}

export const downloadTicket = (pnr) => {
  return `${import.meta.env.VITE_API_BASE_URL}/bookings/${pnr}/ticket`
}
