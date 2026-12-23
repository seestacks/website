/**
 * The Seestack wordmark: Dark Luxury 2-tone obsidian squircle with three glowing
 * Amber Gold stacked bars and clean dark eye cutouts (Raycast / Linear vibe).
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
          <linearGradient id="seestack-wordmark-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#25272E" />
            <stop offset="100%" stopColor="#131419" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="7.6" fill="url(#seestack-wordmark-dark)" />
        <rect
          x="0.6"
          y="0.6"
          width="30.8"
          height="30.8"
          rx="7.1"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <g transform="translate(16 9.8) rotate(-5.8)">
          <rect x="-9.3" y="-2.7" width="18.6" height="5.4" rx="1.9" fill="#FBBF24" />
          <ellipse cx="-2.8" cy="0" rx="1.5" ry="1.65" fill="#1B1D23" />
          <ellipse cx="2.8" cy="0" rx="1.5" ry="1.65" fill="#1B1D23" />
        </g>
        <rect x="7" y="15.2" width="18" height="5.3" rx="1.9" fill="#F59E0B" />
        <rect x="6.1" y="22.2" width="19.8" height="5.3" rx="1.9" fill="#E08508" />
      </svg>
      <span className="text-cream text-[1.0625rem] font-semibold tracking-tight">
        Seestack
      </span>
    </span>
  );
}
