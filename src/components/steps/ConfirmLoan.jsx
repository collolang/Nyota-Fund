// src/components/steps/ConfirmLoan.jsx
import { formatCurrency } from '../../utils/constants';

export default function ConfirmLoan({ loan, phoneNumber, countryCode, onConfirm, onBack, loading, error }) {
  const totalRepayment = loan.amount + loan.fee;
  const displayPhone = `${countryCode}${phoneNumber.slice(0, -4).replace(/\d/g, '*') + phoneNumber.slice(-4)}`;

  return (
    <div className="animate-in">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-amber-50 mx-auto mb-4 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#f59e0b" strokeWidth="2"/>
            <path d="M12 7v5l3 3" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        <h2 className="font-display font-bold text-2xl text-green-700 text-center mb-1">
          Confirm Loan Application
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">You are applying for:</p>

        {/* Loan details */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-5 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 font-medium">Loan Amount</span>
            <span className="font-bold text-gray-900">{formatCurrency(loan.amount)}</span>
          </div>
          <div className="h-px bg-gray-200" />
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 font-medium">Processing Fee</span>
            <span className="font-bold text-gray-900">{formatCurrency(loan.fee)}</span>
          </div>
          <div className="h-px bg-gray-200" />
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 font-medium">Total Repayment</span>
            <span className="font-bold text-gray-900 text-lg">{formatCurrency(totalRepayment)}</span>
          </div>
        </div>

        {/* M-Pesa notice */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-5">
          <p className="text-sm font-semibold text-green-800 text-center">
            📱 You will receive an M-Pesa prompt to pay the processing fee of{' '}
            <strong>{formatCurrency(loan.fee)}</strong>
          </p>
          <p className="text-xs text-green-600 text-center mt-1">Phone: {displayPhone}</p>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-sm mb-4 bg-red-50 rounded-xl px-3 py-2 text-center">{error}</p>
        )}

        {/* Confirm */}
        <button
          onClick={onConfirm}
          disabled={loading}
          className="btn-brand w-full py-4 rounded-2xl text-base mb-3"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing…
            </span>
          ) : (
            'Proceed to Payment'
          )}
        </button>
        <button
          onClick={onBack}
          className="w-full py-3 rounded-2xl bg-gray-900 text-white font-semibold text-base hover:bg-gray-800 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
