/** Inline SVGs only (constitution §6 — no icon packs). Stroke inherits currentColor. */
type P = { className?: string };

export const Peak = ({ className }: P) => (
  // Tahoe Prime mark: a lake reflection of a peak.
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M2 11 L8 3 L13 9 L16 6 L22 11" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M2 14.5 H22" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
    <path d="M4 17.6 L9 13 L13.5 17 L16 14.5 L20 17.6" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round" opacity="0.4" />
  </svg>
);

export const ArrowRight = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowDown = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 4v15M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Play = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
  </svg>
);

export const Phone = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const Mail = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5.5" width="18" height="13" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Quote = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 32" fill="currentColor" aria-hidden="true">
    <path d="M20 32V17.5C20 7.8 25.6 1.6 35 0l1.6 4.4c-5 1.6-7.6 4.5-8 8.6H20V32ZM0 32V17.5C0 7.8 5.6 1.6 15 0l1.6 4.4c-5 1.6-7.6 4.5-8 8.6H0V32Z" />
  </svg>
);

export const Menu = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 8h16M4 15h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const Close = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const Instagram = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
  </svg>
);

export const YouTube = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.5" y="6" width="19" height="12" rx="3.4" stroke="currentColor" strokeWidth="1.4" />
    <path d="M10.5 9.3l4.2 2.7-4.2 2.7V9.3Z" fill="currentColor" />
  </svg>
);

export const Facebook = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M14.5 8.2h2V5.4h-2.3c-2 0-3.2 1.3-3.2 3.4v1.7H8.8v2.8h2.2V21h2.9v-7.7h2.2l.4-2.8h-2.6V9.1c0-.6.2-.9.9-.9Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
);

export const LinkedIn = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="2.4" stroke="currentColor" strokeWidth="1.4" />
    <path d="M7.5 10.5V16M7.5 7.7v.02M11 16v-3c0-1.4.9-2.4 2.2-2.4S15.5 11.6 15.5 13v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const socialIcon = { Instagram, YouTube, Facebook, LinkedIn };

/** Equal Housing Opportunity mark — drawn inline (never hotlinked). */
export const EqualHousing = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M3.5 11.2 12 4.5l8.5 6.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5.5 10.4V19h13v-8.6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M9.2 13h5.6M9.2 15.6h5.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);
