// src/components/steps/PersonalInfo.jsx
import { useState } from 'react';
import { KENYA_COUNTIES, LOAN_REASONS } from '../../utils/constants';
import BottomSheet from '../BottomSheet';

export default function PersonalInfo({ onSubmit, onBack, error }) {
  const [fullName, setFullName] = useState('');
  const [county, setCounty] = useState('');
  const [loanReason, setLoanReason] = useState('');
  const [sheet, setSheet] = useState(null); // 'county' | 'reason' | null

  const handleSubmit = () => onSubmit({ fullName, county, loanReason });

  return (
    <div className="animate-in">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-display font-bold text-2xl text-gray-900 mb-1">Personal Information</h2>
        <p className="text-sm text-gray-500 mb-6">Please provide more details for your application.</p>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            className="input-field"
            placeholder="As it appears on ID"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        {/* County */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">County of Residence</label>
          <button
            onClick={() => setSheet('county')}
            className="input-field text-left flex items-center justify-between"
            style={{ cursor: 'pointer' }}
          >
            <span className={county ? 'text-gray-900' : 'text-gray-400'}>
              {county || 'Select County'}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Reason */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Reason for Loan</label>
          <button
            onClick={() => setSheet('reason')}
            className="input-field text-left flex items-center justify-between"
            style={{ cursor: 'pointer' }}
          >
            <span className={loanReason ? 'text-gray-900' : 'text-gray-400'}>
              {loanReason || 'Select Reason'}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-sm mb-4 bg-red-50 rounded-xl px-3 py-2">{error}</p>
        )}

        {/* CTA */}
        <button
          onClick={handleSubmit}
          className="btn-brand w-full py-4 rounded-2xl text-base"
        >
          Continue →
        </button>
        <button
          onClick={onBack}
          className="w-full text-center text-sm text-gray-400 mt-3 py-2 hover:text-gray-600 transition-colors"
        >
          Go Back
        </button>
      </div>

      {/* County sheet */}
      <BottomSheet
        open={sheet === 'county'}
        title="Select County"
        items={KENYA_COUNTIES}
        selected={county}
        onSelect={(val) => { setCounty(val); setSheet(null); }}
        onClose={() => setSheet(null)}
      />

      {/* Reason sheet */}
      <BottomSheet
        open={sheet === 'reason'}
        title="Select Reason"
        items={LOAN_REASONS}
        selected={loanReason}
        onSelect={(val) => { setLoanReason(val); setSheet(null); }}
        onClose={() => setSheet(null)}
      />
    </div>
  );
}
