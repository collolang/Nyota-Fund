// src/components/SplashScreen.jsx
import { useEffect, useState } from 'react';

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 300);
    const t2 = setTimeout(() => setPhase(2), 900);
    const t3 = setTimeout(() => onDone(), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
      {/* Kenya stripe */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
        <div className="flex-1 bg-[#1a1a1a]" />
        <div className="flex-1 bg-[#be0000]" />
        <div className="flex-1 bg-[#006400]" />
      </div>

      {/* Star */}
      <div
        className="mb-6 transition-all duration-700"
        style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? 'scale(1)' : 'scale(0.4)',
          filter: phase >= 1 ? 'drop-shadow(0 0 24px rgba(234,179,8,0.6))' : 'none',
        }}
      >
        <svg width="88" height="88" viewBox="0 0 88 88">
          <polygon
            points="44,4 54,34 86,34 61,52 71,82 44,64 17,82 27,52 2,34 34,34"
            fill="#eab308"
          />
        </svg>
      </div>

      {/* Logo text */}
      <div
        className="transition-all duration-500 delay-200"
        style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(12px)' }}
      >
        <h1 className="font-display text-5xl font-extrabold tracking-tight">
          <span className="text-[#1a1a1a]">NYOTA </span>
          <span className="text-[#be0000]">FUND</span>
        </h1>
        {/* Three dashes – flag colors */}
        <div className="flex gap-2 justify-center my-2">
          <div className="w-8 h-0.5 bg-[#1a1a1a] rounded" />
          <div className="w-8 h-0.5 bg-[#be0000] rounded" />
          <div className="w-8 h-0.5 bg-[#006400] rounded" />
        </div>
      </div>

      {/* Subtitle */}
      <p
        className="font-body text-xs tracking-[0.25em] text-gray-400 uppercase mt-3 transition-all duration-500 delay-500"
        style={{ opacity: phase >= 2 ? 1 : 0 }}
      >
        Kenya's Youth Empowerment
      </p>

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 flex">
        <div className="flex-1 bg-[#1a1a1a]" />
        <div className="flex-1 bg-[#be0000]" />
        <div className="flex-1 bg-[#006400]" />
      </div>
    </div>
  );
}
