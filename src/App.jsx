// src/App.jsx
import { useState, useCallback } from 'react';
import SplashScreen from './components/SplashScreen';
import Header from './components/Header';
import SelectLoan from './components/steps/SelectLoan';
import PersonalInfo from './components/steps/PersonalInfo';
import PhoneNumber from './components/steps/PhoneNumber';
import ConfirmLoan from './components/steps/ConfirmLoan';
import Processing from './components/steps/Processing';
import Success from './components/steps/Success';
import Failed from './components/steps/Failed';

import { useLoanApplication, STEPS } from './hooks/useLoanApplication';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const {
    state,
    selectLoan,
    submitPersonalInfo,
    submitPhone,
    submitApplication,
    goBack,
    reset,
    update,
  } = useLoanApplication();

  const handleRetry = useCallback(() => {
    update({ step: STEPS.CONFIRM, error: null });
  }, [update]);

  if (!splashDone) {
    return <SplashScreen onDone={() => setSplashDone(true)} />;
  }

  const renderStep = () => {
    switch (state.step) {
      case STEPS.SELECT_LOAN:
        return <SelectLoan onSelect={selectLoan} />;

      case STEPS.PERSONAL_INFO:
        return (
          <PersonalInfo
            onSubmit={submitPersonalInfo}
            onBack={goBack}
            error={state.error}
          />
        );

      case STEPS.PHONE_NUMBER:
        return (
          <PhoneNumber
            onSubmit={submitPhone}
            onBack={goBack}
            error={state.error}
          />
        );

      case STEPS.CONFIRM:
        return (
          <ConfirmLoan
            loan={state.selectedLoan}
            phoneNumber={state.phoneNumber}
            countryCode={state.countryCode}
            onConfirm={submitApplication}
            onBack={goBack}
            loading={state.loading}
            error={state.error}
          />
        );

      case STEPS.PROCESSING:
        return <Processing />;

      case STEPS.SUCCESS:
        return <Success loan={state.selectedLoan} onReset={reset} />;

      case STEPS.FAILED:
        return (
          <Failed
            error={state.error}
            onRetry={handleRetry}
            onReset={reset}
          />
        );

      default:
        return <SelectLoan onSelect={selectLoan} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f0] relative">
      <Header step={state.step} onBack={goBack} />

      <main className="max-w-lg mx-auto px-4 py-5 pb-16">
        {renderStep()}
      </main>

      {/* Footer */}
      <footer className="max-w-lg mx-auto px-4 py-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="text-[11px] text-gray-400">🔒 SSL Secured</span>
          <span className="text-gray-300">·</span>
          <span className="text-[11px] text-gray-400">✅ Licensed</span>
          <span className="text-gray-300">·</span>
          <span className="text-[11px] text-gray-400">🛡️ Protected</span>
        </div>
        <p className="text-[10px] text-gray-300 tracking-widest uppercase">
          © {new Date().getFullYear()} Nyota Fund Kenya
        </p>
      </footer>
    </div>
  );
}
