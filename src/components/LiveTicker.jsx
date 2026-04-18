// src/components/LiveTicker.jsx
import { useEffect, useState } from 'react';

import { LOAN_PRODUCTS } from '../utils/constants';

const PHONE_PREFIXES = ['07', '01', '072', '071', '070', '073', '011'];

function generateMaskedPhone() {
  const prefix = PHONE_PREFIXES[Math.floor(Math.random() * PHONE_PREFIXES.length)];
  const last4 = Math.floor(Math.random() * 9000 + 1000).toString().padStart(4, '0');
  const middleLength = Math.floor(Math.random() * 3) + 4; // 4-6 *
  return `${prefix}${''.padStart(middleLength, '*')}${last4}`;
}

function getRandomLoanAmount() {
  return LOAN_PRODUCTS[Math.floor(Math.random() * LOAN_PRODUCTS.length)].label;
}

export default function LiveTicker() {
  const [notif, setNotif] = useState({ phone: generateMaskedPhone(), amount: getRandomLoanAmount() });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setNotif({ phone: generateMaskedPhone(), amount: getRandomLoanAmount() });
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-sm border border-green-100 transition-all duration-400"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(-6px)' }}
    >
      <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="4" width="20" height="16" rx="3" stroke="#16a34a" strokeWidth="2"/>
          <path d="M2 10h20" stroke="#16a34a" strokeWidth="2"/>
          <path d="M6 15h4" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800">
          {notif.phone} received <span className="text-green-700">{notif.amount}</span>
        </p>
        <p className="text-xs text-gray-400">· just now</p>
      </div>
    </div>
  );
}
