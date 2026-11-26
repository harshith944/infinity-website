import React from 'react';
import type { ServiceVisualKey } from '../data/siteData';

interface ServiceGlyph3DProps {
  visualKey: ServiceVisualKey;
}

export const ServiceGlyph3D: React.FC<ServiceGlyph3DProps> = ({ visualKey }) => {
  switch (visualKey) {
    case 'web':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sg-web" x1="8" y1="10" x2="56" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <rect x="6" y="12" width="52" height="36" rx="8" fill="#0B1633" stroke="url(#sg-web)" strokeWidth="2" />
          <path d="M6 22H58" stroke="url(#sg-web)" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="13" cy="17" r="1.8" fill="#38BDF8" />
          <circle cx="19" cy="17" r="1.8" fill="#818CF8" />
          <path d="M24 31L18 36L24 41" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 31L46 36L40 41" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 29L30 43" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 54H42" stroke="url(#sg-web)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'automation':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sg-auto" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect x="18" y="18" width="28" height="28" rx="7" fill="#0F1736" stroke="url(#sg-auto)" strokeWidth="2.2" />
          <rect x="26" y="26" width="12" height="12" rx="3" fill="url(#sg-auto)" fillOpacity="0.3" stroke="#E0F2FE" strokeWidth="1.6" />
          <path d="M26 10V18M38 10V18M26 46V54M38 46V54M10 26H18M10 38H18M46 26H54M46 38H54" stroke="url(#sg-auto)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'branding':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sg-brand" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBBF24" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <polygon points="32,7 54,20 54,44 32,57 10,44 10,20" fill="#121233" stroke="url(#sg-brand)" strokeWidth="2" />
          <polygon points="32,16 46,24 46,40 32,48 18,40 18,24" fill="url(#sg-brand)" fillOpacity="0.16" stroke="#FBBF24" strokeWidth="1.6" />
          <path d="M32 7V24M54 20L32 32L10 20M32 32V57" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="4" fill="#F8FAFC" />
        </svg>
      );

    case 'marketing':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sg-mkt" x1="8" y1="54" x2="56" y2="10" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect x="10" y="38" width="9" height="16" rx="3" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="27" y="28" width="9" height="26" rx="3" fill="#312E81" stroke="#818CF8" strokeWidth="1.5" />
          <rect x="44" y="16" width="9" height="38" rx="3" fill="#0E7490" stroke="#22D3EE" strokeWidth="1.5" />
          <path d="M12 28L28 19L40 22L52 10" stroke="url(#sg-mkt)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 10H52V18" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'uiux':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sg-uiux" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <rect x="8" y="10" width="32" height="44" rx="7" fill="#0C1734" stroke="url(#sg-uiux)" strokeWidth="2" />
          <rect x="14" y="18" width="20" height="10" rx="3" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.4" />
          <rect x="14" y="33" width="9" height="13" rx="2.5" fill="#818CF8" fillOpacity="0.26" />
          <rect x="26" y="33" width="8" height="13" rx="2.5" fill="#FBBF24" fillOpacity="0.32" />
          <rect x="34" y="22" width="22" height="32" rx="6" fill="#09122B" stroke="#C084FC" strokeWidth="1.8" />
          <circle cx="45" cy="34" r="5" fill="#C084FC" fillOpacity="0.3" stroke="#E9D5FF" strokeWidth="1.4" />
          <path d="M39 45H51" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'business-ops':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sg-ops" x1="8" y1="10" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="0.5" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <rect x="8" y="10" width="18" height="16" rx="4" fill="#0D1736" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="38" y="10" width="18" height="16" rx="4" fill="#0D1736" stroke="#A78BFA" strokeWidth="1.8" />
          <rect x="21" y="38" width="22" height="16" rx="4" fill="#131636" stroke="#FBBF24" strokeWidth="1.8" />
          <path d="M26 18H38M17 26V34C17 36.2 18.8 38 21 38M47 26V34C47 36.2 45.2 38 43 38" stroke="url(#sg-ops)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="46" r="3" fill="#FBBF24" />
        </svg>
      );
  }
};
