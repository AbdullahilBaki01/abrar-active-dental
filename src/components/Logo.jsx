import React, { useId, useState } from 'react';
import { clinicData } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Reusable Abrar Active Dental Brand Logo (Emblem + Wordmark)
 * Includes interactive hover glow/sheen/tilt and instant click burst effect.
 */
export default function Logo({ variant = 'header' }) {
  const { isBn } = useLanguage();
  const [clickBurst, setClickBurst] = useState(false);

  const uid = useId().replace(/:/g, '');
  const bgGradId = `logo-bg-${uid}`;
  const toothGradId = `logo-tooth-${uid}`;
  const arcGradId = `logo-arc-${uid}`;

  const isFooter = variant === 'footer';

  const handleClickEffect = () => {
    setClickBurst(false);
    requestAnimationFrame(() => {
      setClickBurst(true);
    });
    setTimeout(() => {
      setClickBurst(false);
    }, 650);
  };

  return (
    <div
      onClick={handleClickEffect}
      className="relative flex items-center gap-2.5 sm:gap-3 group cursor-pointer select-none px-2 py-1 -mx-2 -my-1 rounded-2xl transition-all duration-300 hover:bg-white/35 active:scale-95"
    >
      {/* Bespoke Dental Emblem with Hover Sheen, Glow & Click Ripple */}
      <div
        className={`relative flex items-center justify-center shrink-0 overflow-hidden transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
          clickBurst
            ? 'scale-110 ring-4 ring-cyan-300/80 shadow-[0_0_26px_rgba(56,189,248,0.85)]'
            : ''
        } ${
          isFooter
            ? 'w-11 h-11 rounded-2xl shadow-lg shadow-sky-950/50 border border-cyan-300/35 group-hover:shadow-[0_0_22px_rgba(56,189,248,0.6)] group-hover:border-cyan-200'
            : 'w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-md shadow-sky-950/20 border border-white/70 group-hover:shadow-[0_0_20px_rgba(14,165,233,0.55)] group-hover:border-cyan-200'
        }`}
      >
        {/* Expanding Ripple Aura on Click */}
        {clickBurst && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-[inherit] bg-cyan-300/50 animate-ping pointer-events-none z-20"
          />
        )}

        {/* Diagonal Glossy Light Sheen Sweep on Hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 pointer-events-none z-10"
        />

        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full rounded-[inherit] relative z-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#072444" />
              <stop offset="55%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id={toothGradId} x1="16" y1="10" x2="32" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id={arcGradId} x1="11" y1="30" x2="37" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="50%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Emblem Background */}
          <rect width="48" height="48" rx="12" fill={`url(#${bgGradId})`} />

          {/* Subtle Inner Highlight Ring */}
          <rect
            x="1.5"
            y="1.5"
            width="45"
            height="45"
            rx="10.5"
            stroke="white"
            strokeOpacity="0.24"
            strokeWidth="1"
          />

          {/* Sculpted Modern Tooth Silhouette */}
          <path
            d="M15.2 15.8C15.2 11.4 19.3 9.8 22.4 11.4C23.4 11.9 24.6 11.9 25.6 11.4C28.7 9.8 32.8 11.4 32.8 15.8C32.8 21.8 33.4 27.6 30.8 34.8C29.7 37.8 27.2 38 25.9 33.5C25.3 31.3 24.7 30.2 24 30.2C23.3 30.2 22.7 31.3 22.1 33.5C20.8 38 18.3 37.8 17.2 34.8C14.6 27.6 15.2 21.8 15.2 15.8Z"
            fill={`url(#${toothGradId})`}
          />

          {/* Radiant Smile Arc */}
          <path
            d="M12 31.5C16.5 35.5 31.5 35.5 36 31.5"
            stroke={`url(#${arcGradId})`}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Enamel Gloss Highlight */}
          <path
            d="M18.6 15.2C18.8 13.7 20 13 21.3 13.3"
            stroke="#38bdf8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />

          {/* Clinical Sparkle Star (Animates on Hover) */}
          <path
            d="M35.5 9.5L36.5 12L39 13L36.5 14L35.5 16.5L34.5 14L32 13L34.5 12L35.5 9.5Z"
            fill="#fbbf24"
            className="origin-[35.5px_13px] transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125"
          />
        </svg>
      </div>

      {/* Typography Wordmark with Smooth Hover Shift */}
      {isFooter ? (
        <div className="transition-transform duration-300 group-hover:translate-x-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-black tracking-tight text-white group-hover:text-cyan-100 transition-colors">
              {isBn ? clinicData.nameBn : 'Abrar Active'}
            </span>
            {!isBn && (
              <span className="text-lg font-extrabold tracking-tight text-cyan-300 group-hover:text-white transition-colors">
                Dental
              </span>
            )}
          </div>
          <span className="text-xs text-sky-300/90 font-medium block">
            {isBn ? clinicData.taglineBn : clinicData.tagline}
          </span>
        </div>
      ) : (
        <div className="flex flex-col leading-none transition-transform duration-300 group-hover:translate-x-0.5">
          <div className="flex items-baseline gap-1">
            <span className="text-[15px] sm:text-base font-black tracking-tight text-[#072444] group-hover:text-sky-900 transition-colors drop-shadow-sm">
              {isBn ? clinicData.nameBn : 'Abrar Active'}
            </span>
            {!isBn && (
              <span className="text-[14px] sm:text-[15px] font-extrabold tracking-tight bg-gradient-to-r from-sky-700 to-cyan-600 group-hover:from-[#072444] group-hover:to-sky-600 bg-clip-text text-transparent transition-all">
                Dental
              </span>
            )}
          </div>
          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-sky-800/80 group-hover:text-sky-950 transition-colors hidden sm:block mt-0.5">
            {isBn ? 'আধুনিক ডেন্টাল কেয়ার' : 'Modern Dental Care'}
          </span>
        </div>
      )}
    </div>
  );
}
