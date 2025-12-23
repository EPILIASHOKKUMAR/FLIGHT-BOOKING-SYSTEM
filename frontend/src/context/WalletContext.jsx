import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getWalletBalance, addToWallet } from '../services/walletService'

const WalletContext = createContext()

export function WalletProvider({ children }) {
  const [balance, setBalance] = useState(50000)
  const [loading, setLoading] = useState(true)

  const fetchBalance = useCallback(async () => {
    try {
      const data = await getWalletBalance()
      setBalance(data.balance)
    } catch (err) {
      console.error('Failed to fetch wallet balance:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBalance()
  }, [fetchBalance])

  const addFunds = async (amount) => {
    try {
      const data = await addToWallet(amount)
      setBalance(data.balance)
      return true
    } catch (err) {
      console.error('Failed to add funds:', err)
      return false
    }
  }

  const refreshBalance = useCallback(() => {
    fetchBalance()
  }, [fetchBalance])

  return (
    <WalletContext.Provider value={{ balance, setBalance, addFunds, refreshBalance, loading }}>
      {children}
    </WalletContext.Provider>
  )
}

export const useWallet = () => useContext(WalletContext)
