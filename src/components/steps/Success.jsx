// src/components/steps/Success.jsx
import { formatCurrency } from '../../utils/constants';

export default function Success({ loan, onReset }) {
  return (
    <div className="animate-in flex flex-col items-center justify-center py-8 px-2">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 w-full text-center">
        {/* Animated check */}
        <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center relative">
          <div className="w-24 h-24 rounded-full border-4 border-green-500 absolute animate-ping opacity-20" />
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="22" fill="#16a34a"/>
            <path d="M12 22l8 8 12-12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h2 className="font-display font-bold text-3xl text-green-700 mb-2">Payment Received!</h2>
        <p className="text-gray-500 text-sm mb-6">
          Your processing fee has been confirmed. Your loan of{' '}
          <strong className="text-gray-800">{formatCurrency(loan.amount)}</strong> will be
          disbursed to your M-Pesa shortly.
        </p>

        {/* Disbursement card */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-green-700 font-medium">Loan Amount</span>
            <span className="font-bold text-green-800 text-lg">{formatCurrency(loan.amount)}</span>
          </div>
          <div className="h-px bg-green-200 mb-3" />
          <p className="text-xs text-green-600 text-center">
            💚 Disbursement expected within 5–10 minutes
          </p>
        </div>

        {/* Steps */}
        <div className="text-left space-y-3 mb-7">
          {[
            'Processing fee received via M-Pesa ✓',
            'Loan approved & queued for disbursement ✓',
            'Funds being sent to your M-Pesa…',
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full flex-shrink-0 ${i < 2 ? 'bg-green-500' : 'bg-amber-400'}`} />
              <span className="text-sm text-gray-700">{step}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onReset}
          className="btn-brand w-full py-4 rounded-2xl text-base"
        >
          Apply for Another Loan
        </button>
      </div>
    </div>
  );
}
