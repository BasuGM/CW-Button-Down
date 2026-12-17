const ink = "#161616";
const sw = 2.6;

export function Scribble({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 36"
      className={`pointer-events-none absolute top-[65%] -left-[15%] h-[0.58em] w-[130%] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 20c16-14 34 10 52-2 14-8 22 12 40 2 16-10 24 8 42 0 14-6 26 8 46 2 10-2 18 2 28 4"
        fill="none"
        stroke="#0069ff"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroLeft({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 340" className={className} aria-hidden="true">
      <g transform="translate(18 8) rotate(-16)">
        <path d="M6 34 92 4 68 62 40 46z" fill="#f7f8fa" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M40 46 92 4l-10 42z" fill="#e4e8ee" stroke={ink} strokeWidth="2" />
      </g>
      <g transform="translate(8 78)">
        <rect width="86" height="70" rx="12" fill="#fff" stroke={ink} strokeWidth={sw} />
        <path d="M16 50h8M16 38h14M16 26h8" stroke="#0069ff" strokeWidth="7" strokeLinecap="round" />
        <path d="M38 54V28M52 54V18M66 54V34" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      </g>
      <g transform="translate(118 96) rotate(-8)">
        <rect width="168" height="112" rx="16" fill="#0069ff" stroke={ink} strokeWidth={sw} />
        <path d="M28 42h78" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M128 28c14 6 18 22 6 30-10 4-20-6-16-16" fill="#ff5b73" stroke={ink} strokeWidth="2" />
      </g>
      <g transform="translate(150 150)">
        <circle cx="46" cy="28" r="26" fill="#f6c7a1" stroke={ink} strokeWidth={sw} />
        <path d="M24 16c4-18 40-18 46 0-8-10-36-10-46 0z" fill={ink} />
        <circle cx="36" cy="30" r="2.2" fill={ink} />
        <circle cx="54" cy="30" r="2.2" fill={ink} />
        <path d="M38 40c3 3 10 3 14 0" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 58h64l10 28H8z" fill="#ffe14a" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
        <path d="M8 86c-16 4-24 20-16 32 8 4 18-4 16-14" fill="#f3b183" stroke={ink} strokeWidth="2.2" />
        <path d="M82 78c18 6 22 22 12 34-8 2-16-8-14-16" fill="#f3b183" stroke={ink} strokeWidth="2.2" />
      </g>
      <g transform="translate(16 230)">
        <rect width="148" height="62" rx="18" fill="#ffe56a" stroke={ink} strokeWidth={sw} />
        <circle cx="32" cy="31" r="14" fill="#f6c7a1" stroke={ink} strokeWidth="2" />
        <path d="M58 24h68M58 40h46" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <path d="M250 70h42" stroke="#0069ff" strokeWidth="9" strokeLinecap="round" />
      <path d="M270 250h36" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function HeroRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 340" className={className} aria-hidden="true">
      <g transform="translate(150 6)">
        <rect width="168" height="112" rx="14" fill="#fff" stroke={ink} strokeWidth={sw} />
        <rect x="16" y="16" width="136" height="80" rx="8" fill="#eef4ff" stroke={ink} strokeWidth="2" />
        <rect x="58" y="36" width="52" height="36" rx="4" fill="#0069ff" />
        <path d="M66 54h36" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(250 4)">
        <circle cx="40" cy="40" r="30" fill="none" stroke={ink} strokeWidth="9" />
        <path d="M40 10a30 30 0 0 1 26 44" fill="none" stroke="#0069ff" strokeWidth="9" strokeLinecap="round" />
        <path d="M40 10a30 30 0 0 0 -10 8" fill="none" stroke="#ffe14a" strokeWidth="9" strokeLinecap="round" />
      </g>
      <g transform="translate(176 92)">
        <circle cx="70" cy="36" r="24" fill="#f6c7a1" stroke={ink} strokeWidth={sw} />
        <path d="M50 24c4-16 36-16 42 0-8-8-32-8-42 0z" fill={ink} />
        <circle cx="62" cy="38" r="2" fill={ink} />
        <circle cx="78" cy="38" r="2" fill={ink} />
        <path d="M40 64h70l8 22H30z" fill="#111" stroke={ink} strokeWidth="2" />
        <path d="M48 86h54l6 36H40z" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
        <path d="M30 96c-14 8-16 24-6 30 8-2 12-12 10-20" fill="#f3b183" stroke={ink} strokeWidth="2" />
        <path d="M112 100c16 6 18 22 8 30-8-2-12-12-10-20" fill="#f3b183" stroke={ink} strokeWidth="2" />
      </g>
      <g transform="translate(28 150) rotate(-10)">
        <rect width="132" height="86" rx="12" fill="#0069ff" stroke={ink} strokeWidth={sw} />
        <circle cx="96" cy="58" r="12" fill="#ffe14a" stroke={ink} strokeWidth="2" />
        <path d="M90 58h4M100 58h4M92 64c2 3 6 3 8 0" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 32h62" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(120 240)">
        <path d="M8 22c22-24 86-22 108 6-26 10-82 8-108-6z" fill="#ffe56a" stroke={ink} strokeWidth={sw} />
        <path d="M28 20c16 6 36 4 52-2" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <rect x="18" y="230" width="78" height="92" rx="10" fill="#fff" stroke={ink} strokeWidth={sw} />
      <path d="M32 254h50M32 272h36M32 290h46" stroke="#d5dbe3" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 70h48" stroke="#0069ff" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

export function PricingLeft({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 260" className={className} aria-hidden="true">
      <g transform="translate(16 24) rotate(-8)">
        <rect width="100" height="78" rx="10" fill="#fff" stroke={ink} strokeWidth={sw} />
        <path d="M16 26h58M16 42h42" stroke="#d5dbe3" strokeWidth="5" strokeLinecap="round" />
        <rect x="62" y="-12" width="30" height="24" rx="5" fill="#ffe14a" stroke={ink} strokeWidth="2" />
      </g>
      <g transform="translate(36 118) rotate(7)">
        <rect width="138" height="86" rx="12" fill="#0069ff" stroke={ink} strokeWidth={sw} />
        <path d="M20 32h78" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="108" cy="58" r="10" fill="#ff8fab" stroke={ink} strokeWidth="2" />
      </g>
      <circle cx="196" cy="196" r="24" fill="#ff8fab" stroke={ink} strokeWidth={sw} />
      <text x="184" y="204" fontSize="22" fontWeight="700" fill={ink}>
        %
      </text>
      <path d="M230 150l32-40 12 20" fill="none" stroke="#f5a524" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(248 28)">
        <rect width="78" height="30" rx="15" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
        <circle cx="58" cy="15" r="8" fill="#ff5d73" />
      </g>
      <path d="M250 90h48" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function PricingRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 260" className={className} aria-hidden="true">
      <circle cx="250" cy="42" r="24" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
      <text x="241" y="50" fontSize="24" fontWeight="700">
        $
      </text>
      <g transform="translate(250 78) rotate(8)">
        <rect width="104" height="82" rx="10" fill="#fff" stroke={ink} strokeWidth={sw} />
        <path d="M16 26h64M16 44h46M16 62h56" stroke="#d5dbe3" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(130 128) rotate(-6)">
        <rect width="146" height="90" rx="12" fill="#0069ff" stroke={ink} strokeWidth={sw} />
        <path d="M22 34h84" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <rect x="104" y="50" width="24" height="18" rx="4" fill="#ff8fab" />
      </g>
      <g transform="translate(24 86)">
        <path d="M4 20c24-22 84-16 104 8-28 8-76 4-104-8z" fill="#ffe56a" stroke={ink} strokeWidth={sw} />
        <path d="M26 18c16 5 34 3 48-4" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <path d="M36 180h46" stroke="#c5cad3" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

export function FeatureSuccess({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 250" className={`h-44 w-full ${className}`} aria-hidden="true">
      <rect x="70" y="28" width="150" height="180" rx="18" fill="#fff" stroke={ink} strokeWidth={sw} />
      <path d="M96 70h98M96 98h72M96 126h86" stroke="#d5dbe3" strokeWidth="7" strokeLinecap="round" />
      <circle cx="390" cy="120" r="62" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
      <path d="M358 122l20 20 42-46" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="250" y="70" width="36" height="110" rx="8" fill="#0069ff" />
    </svg>
  );
}

export function FeaturePower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 250" className={`h-44 w-full ${className}`} aria-hidden="true">
      <rect x="80" y="36" width="190" height="170" rx="16" fill="#fff" stroke={ink} strokeWidth={sw} />
      <path d="M108 78h130M108 108h96M108 138h112" stroke="#d5dbe3" strokeWidth="7" strokeLinecap="round" />
      <rect x="108" y="158" width="78" height="24" rx="8" fill="#0069ff" />
      <rect x="330" y="48" width="180" height="100" rx="16" fill="#0069ff" stroke={ink} strokeWidth={sw} />
      <path d="M356 84h120M356 112h78" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <circle cx="430" cy="190" r="28" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
    </svg>
  );
}

export function FeatureHaul({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 250" className={`h-44 w-full ${className}`} aria-hidden="true">
      <path d="M40 170c90-10 150-80 250-78 90 2 140 50 270 28" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <circle cx="150" cy="132" r="22" fill="#0069ff" stroke={ink} strokeWidth="2" />
      <circle cx="310" cy="86" r="22" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
      <circle cx="500" cy="140" r="22" fill="#ff8fab" stroke={ink} strokeWidth="2" />
      <rect x="230" y="130" width="160" height="78" rx="14" fill="#fff" stroke={ink} strokeWidth={sw} />
      <path d="M252 156h116M252 180h78" stroke="#d5dbe3" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function AudienceBanner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1100 200" className={className} aria-hidden="true">
      <rect width="1100" height="200" rx="18" fill="#f4f5f7" />
      <rect x="48" y="36" width="180" height="128" rx="16" fill="#fff" stroke={ink} strokeWidth={sw} />
      <path d="M74 74h120M74 100h88M74 126h104" stroke="#d5dbe3" strokeWidth="7" strokeLinecap="round" />
      <circle cx="340" cy="100" r="48" fill="#ffe14a" stroke={ink} strokeWidth={sw} />
      <path d="M318 102l16 16 30-34" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <rect x="420" y="70" width="200" height="18" rx="9" fill="#0069ff" />
      <rect x="420" y="104" width="150" height="14" rx="7" fill="#d5dbe3" />
      <rect x="700" y="46" width="170" height="108" rx="14" fill="#0069ff" />
      <path d="M724 86h110M724 112h72" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <circle cx="960" cy="110" r="36" fill="#ff8fab" stroke={ink} strokeWidth={sw} />
    </svg>
  );
}
