// src/components/Header.jsx
import { STEPS } from '../hooks/useLoanApplication';

const STEP_LABELS = {
  [STEPS.SELECT_LOAN]:   null,
  [STEPS.PERSONAL_INFO]: 'Personal Info',
  [STEPS.PHONE_NUMBER]:  'Phone Number',
  [STEPS.CONFIRM]:       'Confirm',
  [STEPS.PROCESSING]:    'Processing',
  [STEPS.SUCCESS]:       'Done',
  [STEPS.FAILED]:        'Failed',
};

const PROGRESS = {
  [STEPS.SELECT_LOAN]:   0,
  [STEPS.PERSONAL_INFO]: 1,
  [STEPS.PHONE_NUMBER]:  2,
  [STEPS.CONFIRM]:       3,
  [STEPS.PROCESSING]:    4,
  [STEPS.SUCCESS]:       4,
  [STEPS.FAILED]:        4,
};

export default function Header({ step, onBack }) {
  const label = STEP_LABELS[step];
  const progress = PROGRESS[step];
  const showBack = [STEPS.PERSONAL_INFO, STEPS.PHONE_NUMBER, STEPS.CONFIRM].includes(step);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100">
      {/* Kenya flag stripe */}
      <div className="h-1 flex">
        <div className="flex-1 bg-[#1a1a1a]" />
        <div className="flex-1 bg-[#be0000]" />
        <div className="flex-1 bg-[#006400]" />
      </div>

      <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors flex-shrink-0"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="#374151" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}

        <div className="flex-1 text-center">
          <h1 className="font-display font-bold text-base text-gray-900">
            {label || 'NYOTA FUND KE'}
          </h1>
        </div>

        {/* Spacer to balance back button */}
        {showBack && <div className="w-9" />}
      </div>

      {/* Progress bar – only during application flow */}
      {progress > 0 && progress <= 3 && (
        <div className="px-4 pb-2 max-w-lg mx-auto">
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className="flex-1 h-1 rounded-full transition-all duration-500"
                style={{
                  background: s <= progress
                    ? 'linear-gradient(90deg, #1a1a1a, #be0000, #006400)'
                    : '#e5e7eb',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
