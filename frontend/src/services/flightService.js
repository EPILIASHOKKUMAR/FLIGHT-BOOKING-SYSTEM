import api from './api'

export const searchFlights = async (departure, arrival, date) => {
  const { data } = await api.get('/flights/search', {
    params: { departure, arrival, date },
  })
  return data
}

export const getAllFlights = async () => {
  const { data } = await api.get('/flights')
  return data
}

export const getFlightById = async (id) => {
  const { data } = await api.get(`/flights/${id}`)
  return data
}
