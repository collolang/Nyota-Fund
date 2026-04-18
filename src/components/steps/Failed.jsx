// src/components/steps/Failed.jsx
export default function Failed({ error, onRetry, onReset }) {
  return (
    <div className="animate-in flex flex-col items-center justify-center py-8 px-2">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 w-full text-center">
        {/* X icon */}
        <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="22" fill="#ef4444"/>
            <path d="M15 15l14 14M29 15L15 29" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </div>

        <h2 className="font-display font-bold text-2xl text-red-600 mb-2">Payment Failed</h2>
        <p className="text-gray-500 text-sm mb-4">
          {error || 'We could not confirm your M-Pesa payment. Please try again.'}
        </p>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 text-left">
          <p className="text-sm font-semibold text-amber-800 mb-2">Common reasons:</p>
          <ul className="text-xs text-amber-700 space-y-1 list-disc list-inside">
            <li>STK Push was cancelled or timed out</li>
            <li>Insufficient M-Pesa balance</li>
            <li>Wrong M-Pesa PIN entered</li>
            <li>Poor network connection</li>
          </ul>
        </div>

        <button
          onClick={onRetry}
          className="btn-brand w-full py-4 rounded-2xl text-base mb-3"
        >
          Try Again
        </button>
        <button
          onClick={onReset}
          className="w-full py-3 rounded-2xl bg-gray-100 text-gray-700 font-semibold text-base hover:bg-gray-200 transition-colors"
        >
          Start Over
        </button>
      </div>
    </div>
  );
}
