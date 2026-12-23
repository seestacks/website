/**
 * The Seestack wordmark: Warm Amber-Orange squircle with three soft cream-white
 * stacked bars and clean Amber eye cutouts (Discord-style 2-tone harmony).
 */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        width="24"
        height="24"
        className="h-[24px] w-[24px] shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="seestack-wordmark-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCB824" />
            <stop offset="55%" stopColor="#F28F0A" />
            <stop offset="100%" stopColor="#DA6D05" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="7.6" fill="url(#seestack-wordmark-gold)" />
        <g transform="translate(16 9.8) rotate(-5.8)">
          <rect x="-9.3" y="-2.7" width="18.6" height="5.4" rx="1.9" fill="#FFFDFB" />
          <ellipse cx="-2.8" cy="0" rx="1.5" ry="1.65" fill="#EE8B0A" />
          <ellipse cx="2.8" cy="0" rx="1.5" ry="1.65" fill="#EE8B0A" />
        </g>
        <rect x="7" y="15.2" width="18" height="5.3" rx="1.9" fill="#FFF8EB" />
        <rect x="6.1" y="22.2" width="19.8" height="5.3" rx="1.9" fill="#FCEFD9" />
      </svg>
      <span className="text-cream text-[1.0625rem] font-semibold tracking-tight">
        Seestack
      </span>
    </span>
  );
}
