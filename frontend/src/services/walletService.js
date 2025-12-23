import api from './api'

export const getWalletBalance = async () => {
  const { data } = await api.get('/wallet')
  return data
}

export const deductFromWallet = async (amount) => {
  const { data } = await api.post('/wallet/deduct', { amount })
  return data
}

export const addToWallet = async (amount) => {
  const { data } = await api.post('/wallet/add', { amount })
  return data
}

export const getWallet = async () => {
  const { data } = await api.get('/wallet')
  return data
}

export const getTransactions = async () => {
  const { data } = await api.get('/wallet/transactions')
  return data
}
