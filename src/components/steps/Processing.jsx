// src/components/steps/Processing.jsx
export default function Processing() {
  return (
    <div className="animate-in flex flex-col items-center justify-center py-12 px-6">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 w-full text-center">
        {/* Spinner */}
        <div className="w-20 h-20 mx-auto mb-6 relative">
          <div className="w-20 h-20 rounded-full border-4 border-green-100" />
          <div className="w-20 h-20 rounded-full border-4 border-t-green-600 border-r-transparent border-b-transparent border-l-transparent animate-spin absolute inset-0" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">📱</span>
          </div>
        </div>

        <h2 className="font-display font-bold text-2xl text-gray-900 mb-2">Processing…</h2>
        <p className="text-sm text-gray-500 mb-6">
          An M-Pesa STK push has been sent to your phone. Please check your phone and enter your M-Pesa PIN to complete the processing fee payment.
        </p>

        {/* Steps */}
        <div className="bg-green-50 rounded-2xl p-4 text-left space-y-3">
          {[
            { done: true,    label: 'Application submitted' },
            { done: true,    label: 'STK push sent to your phone' },
            { done: false,   label: 'Awaiting M-Pesa payment…' },
            { done: false,   label: 'Loan disbursement' },
          ].map(({ done, label }, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                done ? 'bg-green-600' : 'bg-gray-200'
              }`}>
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
                )}
              </div>
              <span className={`text-sm ${done ? 'font-medium text-green-800' : 'text-gray-500'}`}>
                {label}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-400 mt-4">
          Do not close this page. This may take up to 60 seconds.
        </p>
      </div>
    </div>
  );
}
