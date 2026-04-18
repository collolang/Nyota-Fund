// src/components/steps/SelectLoan.jsx
import { useState } from 'react';
import LiveTicker from '../LiveTicker';
import { LOAN_PRODUCTS, formatCurrency } from '../../utils/constants';

export default function SelectLoan({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="animate-in">
      {/* Header hero card */}
      <div className="bg-white rounded-3xl p-6 mb-4 shadow-sm border border-gray-100">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 88 88">
              <polygon points="44,4 54,34 86,34 61,52 71,82 44,64 17,82 27,52 2,34 34,34" fill="#16a34a"/>
            </svg>
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-gray-900 leading-tight">Extra Mkopo</h2>
            <p className="text-xs text-gray-500 italic">Kuza, Imarisha, Endeleza Vijana!</p>
          </div>
        </div>

        {/* Kenya flag stripe */}
        <div className="h-1 rounded-full overflow-hidden flex mb-5">
          <div className="flex-1 bg-[#1a1a1a]"/>
          <div className="flex-1 bg-[#be0000]"/>
          <div className="flex-1 bg-[#006400]"/>
        </div>

        {/* Amount range */}
        <div className="text-center mb-5">
          <p className="font-display font-extrabold text-4xl text-green-700 leading-tight">
            Ksh. 5,000 – 75,000
          </p>
          <p className="text-sm text-gray-500 mt-1">Youth empowerment financing available nationwide</p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-2 gap-3 mb-2">
          {[
            { icon: '⚡', label: 'Fast approval' },
            { icon: '📱', label: 'Paperless' },
            { icon: '🔒', label: 'Secure' },
            { icon: '👥', label: 'Youth-focused' },
          ].map(({ icon, label }) => (
            <div key={label} className="bg-gray-50 rounded-2xl p-3 flex flex-col items-center gap-1.5">
              <span className="text-2xl">{icon}</span>
              <span className="text-xs font-semibold text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live disbursement ticker */}
      <div className="mb-4">
        <LiveTicker />
      </div>

      {/* Loan grid */}
      <h3 className="font-display font-semibold text-base text-gray-700 mb-3 px-1">
        Select Loan Amount
      </h3>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {LOAN_PRODUCTS.map((product) => (
          <button
            key={product.amount}
            onClick={() => onSelect(product)}
            onMouseEnter={() => setHovered(product.amount)}
            onMouseLeave={() => setHovered(null)}
            className={`loan-card bg-white rounded-2xl p-4 text-left transition-all duration-200 ${
              hovered === product.amount ? 'selected' : ''
            }`}
          >
            <p className="font-display font-bold text-green-700 text-lg leading-tight">
              {formatCurrency(product.amount)}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">Fee: {formatCurrency(product.fee)}</p>
          </button>
        ))}
      </div>

      {/* Security badge */}
      <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm text-center">
        <p className="font-semibold text-gray-700 mb-3 text-sm">Your security is our priority</p>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[
            { icon: '🔒', label: 'SSL SECURED' },
            { icon: '✅', label: 'LICENSED' },
            { icon: '🛡️', label: 'PROTECTED' },
            { icon: '👥', label: 'TRUSTED' },
          ].map(({ icon, label }) => (
            <div key={label} className="bg-gray-50 rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="text-sm">{icon}</span>
              <span className="text-[11px] font-bold text-gray-600 tracking-wide">{label}</span>
            </div>
          ))}
        </div>
        <p className="text-[10px] tracking-widest text-gray-400 uppercase">
          Empowering thousands of Kenyan youth
        </p>
      </div>
    </div>
  );
}
