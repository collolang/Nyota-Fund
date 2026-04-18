// src/components/steps/PhoneNumber.jsx
import { useState } from 'react';
import { COUNTRY_CODES } from '../../utils/constants';
import BottomSheet from '../BottomSheet';

export default function PhoneNumber({ onSubmit, onBack, error }) {
  const [countryCode, setCountryCode] = useState('+254');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showCodes, setShowCodes] = useState(false);

  const selectedCountry = COUNTRY_CODES.find((c) => c.code === countryCode) || COUNTRY_CODES[0];

  const handleSubmit = () => onSubmit({ phoneNumber, countryCode });

  const formatDisplay = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 9);
    return digits;
  };

  return (
    <div className="animate-in">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-display font-bold text-2xl text-gray-900 mb-1">Confirm Details</h2>
        <p className="text-sm text-gray-500 mb-6">Enter your phone number to receive the M-Pesa payment prompt.</p>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
          <div className="flex gap-2">
            {/* Country code picker */}
            <button
              onClick={() => setShowCodes(true)}
              className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-3.5 min-w-[90px] hover:bg-gray-200 transition-colors"
            >
              <span className="text-lg">{selectedCountry.flag}</span>
              <span className="font-semibold text-sm text-gray-700">{countryCode}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Phone input */}
            <input
              type="tel"
              inputMode="numeric"
              className="input-field flex-1"
              placeholder="7xx xxx xxx"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(formatDisplay(e.target.value))}
              maxLength={9}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2 ml-1">
            Format: {countryCode} 7XX XXX XXX
          </p>
        </div>

        {/* M-Pesa info */}
        <div className="bg-green-50 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <span className="text-2xl mt-0.5">📱</span>
          <div>
            <p className="text-sm font-semibold text-green-800">M-Pesa Payment</p>
            <p className="text-xs text-green-700 mt-0.5">
              You will receive an STK push on this number to complete the processing fee payment.
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-sm mb-4 bg-red-50 rounded-xl px-3 py-2">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          className="btn-brand w-full py-4 rounded-2xl text-base"
        >
          Proceed
        </button>
        <button
          onClick={onBack}
          className="w-full text-center text-sm text-gray-400 mt-3 py-2 hover:text-gray-600 transition-colors"
        >
          Go Back
        </button>
      </div>

      {/* Country code selector */}
      {showCodes && (
        <div className="modal-overlay" onClick={() => setShowCodes(false)}>
          <div
            className="modal-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
            <h3 className="font-display font-bold text-lg mb-4">Country Code</h3>
            {COUNTRY_CODES.map((c) => (
              <button
                key={c.code}
                onClick={() => { setCountryCode(c.code); setShowCodes(false); }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 transition-colors border-b border-gray-50 ${
                  countryCode === c.code ? 'bg-green-50' : ''
                }`}
              >
                <span className="text-2xl">{c.flag}</span>
                <span className="flex-1 text-left font-medium text-gray-800">{c.name}</span>
                <span className="text-gray-500 font-semibold">{c.code}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
