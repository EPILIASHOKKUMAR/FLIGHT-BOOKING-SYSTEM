import { formatCurrency } from '../../utils/currency'
import SurgeBadge from '../flight/SurgeBadge'

export default function PriceSummary({ basePrice, surgePercent, totalPrice }) {
  const surgeAmount = surgePercent > 0 ? Math.round(basePrice * surgePercent / 100) : 0

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 p-4 text-white">
        <h3 className="font-bold flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Price Summary
        </h3>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div className="flex justify-between text-gray-600">
          <span>Base Fare</span>
          <span className="font-medium">{formatCurrency(basePrice)}</span>
        </div>

        {surgePercent > 0 && (
          <div className="flex justify-between items-center text-orange-600 bg-orange-50 -mx-5 px-5 py-3">
            <div className="flex items-center gap-2">
              <span>Surge Pricing</span>
              <SurgeBadge surgePercent={surgePercent} />
            </div>
            <span className="font-medium">+{formatCurrency(surgeAmount)}</span>
          </div>
        )}

        <div className="flex justify-between text-gray-600">
          <span>Convenience Fee</span>
          <span className="text-green-600 font-medium">FREE</span>
        </div>

        <hr className="border-gray-200" />

        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-gray-800">Total Amount</span>
          <span className="text-2xl font-bold text-blue-600">
            {formatCurrency(totalPrice)}
          </span>
        </div>

        {/* Trust Badges */}
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Instant
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
