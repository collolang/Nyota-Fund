// src/components/BottomSheet.jsx
import { useEffect } from 'react';

export default function BottomSheet({ open, title, items, selected, onSelect, onClose }) {
  // Prevent body scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-sheet"
        style={{ maxWidth: 480, width: '100%' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />

        {/* Title */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="max-h-80 overflow-y-auto -mx-2">
          {items.map((item) => (
            <button
              key={item}
              onClick={() => onSelect(item)}
              className={`w-full text-left px-4 py-3.5 flex items-center justify-between border-b border-gray-50 hover:bg-green-50 transition-colors rounded-xl ${
                selected === item ? 'bg-green-50' : ''
              }`}
            >
              <span className={`text-base ${selected === item ? 'font-semibold text-green-700' : 'text-gray-700'}`}>
                {item}
              </span>
              {selected === item && (
                <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
