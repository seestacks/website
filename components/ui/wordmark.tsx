/**
 * The Seestack wordmark: Amber Gold squircle with three bold jet-black stacked books
 * and cheeky white eyes tucked inside the slightly tilted top book.
 * Matches the favicon in `app/icon.svg` and the native See Stack Mac app icon.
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
          <linearGradient id="seestack-wordmark-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCB814" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#DF7F05" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="7.6" fill="url(#seestack-wordmark-bg)" />
        <g transform="translate(16 9.8) rotate(-6.3)">
          <rect x="-9.3" y="-2.7" width="18.6" height="5.4" rx="1.8" fill="#0E1116" />
          <circle cx="-2.7" cy="0" r="1.65" fill="#FFFFFF" />
          <circle cx="-2.35" cy="-0.15" r="0.72" fill="#0E1116" />
          <circle cx="2.7" cy="0" r="1.65" fill="#FFFFFF" />
          <circle cx="3.05" cy="-0.15" r="0.72" fill="#0E1116" />
        </g>
        <rect x="7" y="15.2" width="18" height="5.3" rx="1.8" fill="#0E1116" />
        <rect x="6.1" y="22.2" width="19.8" height="5.3" rx="1.8" fill="#0E1116" />
      </svg>
      <span className="text-cream text-[1.0625rem] font-semibold tracking-tight">
        Seestack
      </span>
    </span>
  );
}
