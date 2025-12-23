export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col justify-center items-center animate-fadeIn">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-32 left-10 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-500/15 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10">
        <div className="relative">
          {/* Outer glow */}
          <div className="absolute inset-0 w-16 h-16 rounded-full bg-blue-500/30 blur-xl animate-pulse"></div>
          
          {/* Main loader */}
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-blue-800"></div>
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-400 border-r-blue-500 animate-spin"></div>
            
            {/* Center plane icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400 animate-pulse-soft" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <p className="mt-6 text-white font-medium text-center">{text}</p>
        
        {/* Loading dots */}
        <div className="flex gap-1 mt-2 justify-center">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
        </div>
      </div>
    </div>
  )
}
