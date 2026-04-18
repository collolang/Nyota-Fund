// src/hooks/useLoanApplication.js
import { useState, useCallback } from 'react';
import { submitLoanApplication, checkPaymentStatus } from '../api/loanApi';

export const STEPS = {
  SELECT_LOAN: 'SELECT_LOAN',
  PERSONAL_INFO: 'PERSONAL_INFO',
  PHONE_NUMBER: 'PHONE_NUMBER',
  CONFIRM: 'CONFIRM',
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
};

const initialState = {
  step: STEPS.SELECT_LOAN,
  selectedLoan: null,
  fullName: '',
  county: '',
  loanReason: '',
  phoneNumber: '',
  countryCode: '+254',
  applicationId: null,
  error: null,
  loading: false,
};

export function useLoanApplication() {
  const [state, setState] = useState(initialState);

  const update = useCallback((updates) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const selectLoan = useCallback((loan) => {
    update({ selectedLoan: loan, step: STEPS.PERSONAL_INFO, error: null });
  }, [update]);

  const submitPersonalInfo = useCallback(({ fullName, county, loanReason }) => {
    if (!fullName.trim() || !county || !loanReason) {
      update({ error: 'Please fill in all fields.' });
      return;
    }
    update({ fullName, county, loanReason, step: STEPS.PHONE_NUMBER, error: null });
  }, [update]);

  const submitPhone = useCallback(({ phoneNumber, countryCode }) => {
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 9) {
      update({ error: 'Please enter a valid phone number.' });
      return;
    }
    update({ phoneNumber: digits, countryCode, step: STEPS.CONFIRM, error: null });
  }, [update]);

  const submitApplication = useCallback(async () => {
    update({ loading: true, error: null, step: STEPS.PROCESSING });
    try {
      const fullPhone = `${state.countryCode.replace('+', '')}${state.phoneNumber}`;
      const result = await submitLoanApplication({
        amount: state.selectedLoan.amount,
        processingFee: state.selectedLoan.fee,
        fullName: state.fullName,
        county: state.county,
        loanReason: state.loanReason,
        phoneNumber: fullPhone,
      });

      update({ applicationId: result.applicationId, loading: false });

      // Poll for payment status
      pollStatus(result.applicationId);
    } catch (err) {
      update({ loading: false, error: err.message, step: STEPS.CONFIRM });
    }
  }, [state, update]);

  const pollStatus = useCallback(async (applicationId) => {
    const maxAttempts = 20;
    let attempts = 0;

    const poll = async () => {
      try {
        const result = await checkPaymentStatus(applicationId);
        if (result.status === 'paid') {
          update({ step: STEPS.SUCCESS });
        } else if (result.status === 'failed' || result.status === 'cancelled') {
          update({ step: STEPS.FAILED, error: result.message });
        } else if (attempts < maxAttempts) {
          attempts++;
          setTimeout(poll, 3000);
        } else {
          update({ step: STEPS.FAILED, error: 'Payment timeout. Please try again.' });
        }
      } catch {
        if (attempts < maxAttempts) {
          attempts++;
          setTimeout(poll, 3000);
        }
      }
    };

    poll();
  }, [update]);

  const goBack = useCallback(() => {
    const backMap = {
      [STEPS.PERSONAL_INFO]: STEPS.SELECT_LOAN,
      [STEPS.PHONE_NUMBER]: STEPS.PERSONAL_INFO,
      [STEPS.CONFIRM]: STEPS.PHONE_NUMBER,
    };
    const prev = backMap[state.step];
    if (prev) update({ step: prev, error: null });
  }, [state.step, update]);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    selectLoan,
    submitPersonalInfo,
    submitPhone,
    submitApplication,
    goBack,
    reset,
    update,
  };
}
