import { useState } from 'react'
import { useWallet } from '../../context/WalletContext'
import { formatCurrency } from '../../utils/currency'
import Loader from '../../components/common/Loader'

export default function Wallet() {
  const { balance, addFunds, loading } = useWallet()
  const [amount, setAmount] = useState('')
  const [adding, setAdding] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const quickAmounts = [500, 1000, 2000, 5000]

  const handleAddFunds = async (e) => {
    e.preventDefault()
    if (amount > 0) {
      setAdding(true)
      setMessage({ type: '', text: '' })
      const success = await addFunds(Number(amount))
      if (success) {
        setMessage({ type: 'success', text: `₹${Number(amount).toLocaleString()} added successfully!` })
        setAmount('')
      } else {
        setMessage({ type: 'error', text: 'Failed to add funds. Please try again.' })
      }
      setAdding(false)
    }
  }

  if (loading) return <Loader text="Loading wallet..." />

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-28 pb-16 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white">My Wallet</h1>
          <p className="text-slate-400 text-sm">Manage your SkyBook balance</p>
        </div>

        {/* Balance Card */}
        <div className="bg-blue-600 rounded-2xl p-6 mb-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Available Balance</p>
              <p className="text-white font-medium">SkyBook Wallet</p>
            </div>
          </div>
          <p className="text-4xl font-bold text-white">{formatCurrency(balance)}</p>
        </div>

        {/* Add Money */}
        <div className="bg-white rounded-xl p-5 shadow-lg">
          <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Money
          </h2>

          <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide font-medium">Quick select</p>
          <div className="grid grid-cols-4 gap-2 mb-5">
            {quickAmounts.map((amt) => (
              <button key={amt} type="button" onClick={() => setAmount(amt.toString())}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  amount === amt.toString()
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}>
                ₹{amt.toLocaleString()}
              </button>
            ))}
          </div>

          <form onSubmit={handleAddFunds} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">Enter Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600 font-semibold">₹</span>
                <input type="number" placeholder="0" value={amount} onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl py-3.5 pl-9 pr-4 text-xl font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" min="1" />
              </div>
            </div>

            <button type="submit" disabled={adding || !amount}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all">
              {adding ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Adding...</>
              ) : (
                <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>Add Money</>
              )}
            </button>

            {message.text && (
              <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                {message.type === 'success' ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                )}
                {message.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
