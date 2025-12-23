export default function ErrorMessage({ message }) {
  if (!message) return null

  return (
    <div className="animate-scaleIn bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="flex-1">
        <p className="font-semibold text-red-700">Something went wrong</p>
        <p className="text-sm text-red-600 mt-0.5">{message}</p>
      </div>
    </div>
  )
}
