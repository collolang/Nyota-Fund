/**
 * api/loanApi.js
 * Central API module for all backend communication.
 * All functions communicate with your Express/Node backend,
 * which then handles M-Pesa Daraja API calls securely.
 */

import axios from 'axios';

// ─── Axios Instance ────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor – attach auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nyota_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor – normalize errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

// ─── Loan Endpoints ────────────────────────────────────────────────────────────

/**
 * Submit a loan application.
 * Backend validates the data, initiates STK Push, and stores the application.
 *
 * @param {Object} payload
 * @param {number}  payload.amount        - Loan amount in KES
 * @param {number}  payload.processingFee - Fee in KES
 * @param {string}  payload.fullName      - Applicant's full name
 * @param {string}  payload.county        - County of residence
 * @param {string}  payload.loanReason    - Reason for loan
 * @param {string}  payload.phoneNumber   - Format: 2547XXXXXXXX
 * @returns {Promise<{ applicationId: string, message: string }>}
 */
export const submitLoanApplication = (payload) =>
  api.post('/api/loans/apply', payload);

/**
 * Initiate M-Pesa STK Push for processing fee payment.
 * Called by the backend after application is created, but can also be
 * triggered from frontend for retry scenarios.
 *
 * @param {Object} payload
 * @param {string} payload.applicationId - ID from submitLoanApplication
 * @param {string} payload.phoneNumber   - Format: 2547XXXXXXXX
 * @param {number} payload.amount        - Processing fee amount
 * @returns {Promise<{ checkoutRequestId: string, message: string }>}
 */
export const initiateStkPush = (payload) =>
  api.post('/api/mpesa/stk-push', payload);

/**
 * Poll the status of an STK Push / loan application.
 * Call this every ~3s after STK Push until status changes.
 *
 * @param {string} applicationId
 * @returns {Promise<{ status: 'pending'|'paid'|'failed'|'cancelled', message: string }>}
 */
export const checkPaymentStatus = (applicationId) =>
  api.get(`/api/loans/status/${applicationId}`);

/**
 * Fetch loan tiers/products from the backend.
 * Allows dynamic configuration without frontend redeploys.
 *
 * @returns {Promise<Array<{ amount: number, fee: number, label: string }>>}
 */
export const getLoanProducts = () =>
  api.get('/api/loans/products');

// ─── Export raw instance for custom calls ─────────────────────────────────────
export default api;
