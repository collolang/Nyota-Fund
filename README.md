# Nyota Fund – Frontend

Kenya's Youth Empowerment Loan Platform. Built with **React + Vite + Tailwind CSS**.

## Project Structure

```
nyota-fund/
├── src/
│   ├── api/
│   │   └── loanApi.js          ← All backend API calls (Axios)
│   ├── components/
│   │   ├── steps/
│   │   │   ├── SelectLoan.jsx   ← Loan amount selection grid
│   │   │   ├── PersonalInfo.jsx ← Full name, county, reason
│   │   │   ├── PhoneNumber.jsx  ← Phone + country code picker
│   │   │   ├── ConfirmLoan.jsx  ← Summary + STK push trigger
│   │   │   ├── Processing.jsx   ← Awaiting M-Pesa payment
│   │   │   ├── Success.jsx      ← Payment confirmed
│   │   │   └── Failed.jsx       ← Payment failed / retry
│   │   ├── BottomSheet.jsx      ← Reusable bottom sheet modal
│   │   ├── Header.jsx           ← Sticky header + progress bar
│   │   ├── LiveTicker.jsx       ← Simulated live disbursements
│   │   └── SplashScreen.jsx     ← Animated splash/intro
│   ├── hooks/
│   │   └── useLoanApplication.js ← Full application state machine
│   ├── utils/
│   │   └── constants.js         ← Counties, reasons, loan tiers
│   ├── App.jsx                  ← Root component, step router
│   ├── main.jsx                 ← React entry point
│   └── index.css                ← Tailwind + global styles
├── .env.example                 ← Environment variable template
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and configure environment variables
cp .env.example .env.local
# Edit .env.local and set VITE_API_URL to your backend URL

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
```

## Environment Variables

| Variable           | Description                        | Default                  |
|--------------------|------------------------------------|--------------------------|
| `VITE_API_URL`     | Your backend API base URL          | `http://localhost:5000`  |
| `VITE_MPESA_SHORTCODE` | M-Pesa shortcode (display only) | `174379`                 |

## Backend API Contract

The frontend expects these endpoints on your backend:

### `POST /api/loans/apply`
Submit a new loan application.

**Request body:**
```json
{
  "amount": 15000,
  "processingFee": 550,
  "fullName": "John Doe",
  "county": "Nairobi",
  "loanReason": "Business Expansion",
  "phoneNumber": "254712335623"
}
```

**Response:**
```json
{
  "applicationId": "APP-XXXX",
  "message": "Application received. STK push sent."
}
```

### `POST /api/mpesa/stk-push`
Initiate M-Pesa STK Push.

**Request body:**
```json
{
  "applicationId": "APP-XXXX",
  "phoneNumber": "254712335623",
  "amount": 550
}
```

**Response:**
```json
{
  "checkoutRequestId": "ws_CO_XXXX",
  "message": "STK Push sent successfully"
}
```

### `GET /api/loans/status/:applicationId`
Poll payment status.

**Response:**
```json
{
  "status": "paid",
  "message": "Payment confirmed"
}
```

`status` values: `pending` | `paid` | `failed` | `cancelled`

### `GET /api/loans/products` *(optional)*
Fetch dynamic loan products (falls back to hardcoded `constants.js`).

---

## M-Pesa Integration Notes

- The frontend **only** sends phone number, amount, and application details to your backend.
- Your backend handles all **Daraja API** calls (OAuth token, STK Push, callbacks).
- Never expose your Daraja `ConsumerKey` or `ConsumerSecret` in the frontend.
- The frontend polls `/api/loans/status/:id` every 3 seconds for up to 60 seconds.
- Your backend should update the loan status when it receives the M-Pesa callback.

## Tech Stack

- **React 18** – UI framework
- **Vite** – Build tool & dev server
- **Tailwind CSS 3** – Utility-first styling
- **Axios** – HTTP client with interceptors
- **React Router DOM** – Routing (ready for multi-page expansion)
- **Lucide React** – Icons
