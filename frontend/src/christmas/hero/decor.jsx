/* ──────────────────────────────────────────────────────────────
   Minimal, crisp vector accents for <ChristmasHero />.
   Used alongside /hero_christmas.png so the hero stays clean,
   lightweight, and faithful to the luxury Christmas mockup.
────────────────────────────────────────────────────────────── */

/* ═════════════ SANTA HAT on the title "W" ═════════════ */
export function SantaHat({ className = "" }) {
  return (
    <svg className={`ch-hat ${className}`} viewBox="0 0 120 92" aria-hidden="true">
      <defs>
        <linearGradient id="chHatRed" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#d93b46" />
          <stop offset="0.55" stopColor="#b12630" />
          <stop offset="1" stopColor="#75151d" />
        </linearGradient>
        <linearGradient id="chHatFur" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e4e9eb" />
        </linearGradient>
      </defs>
      <path
        d="M14 66C10 34 36 8 66 8c22 0 34 14 42 32 4 8 10 12 16 14-8 4-20 2-28-4-6-4-8-10-10-14-10 14-26 22-46 26z"
        fill="url(#chHatRed)"
      />
      <path
        d="M30 50c10-18 28-30 48-30"
        fill="none"
        stroke="#f27a82"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity=".45"
      />
      <circle cx="110" cy="52" r="10.5" fill="url(#chHatFur)" />
      <circle cx="107" cy="49" r="3.5" fill="#fff" opacity=".8" />
      <g fill="url(#chHatFur)">
        <rect x="4" y="58" width="82" height="22" rx="11" />
        {[14, 28, 42, 56, 70].map((x) => (
          <circle key={x} cx={x} cy={69} r="12.5" />
        ))}
      </g>
      <path
        d="M8 74c20 7 58 7 76 0"
        fill="none"
        stroke="#d5e0e3"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ═════════════ HOLLY & BERRIES DIVIDER ═════════════ */
function HollyLeaf({ rot, x = 0, y = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path
        d="M0 0c4-8 10-8 13-4 4-6 11-4 14 0 4-5 11-3 14 2 4-4 9-1 10 3-6 4-8 8-14 8-3 5-9 5-13 1-4 4-10 3-13-1-5 3-10 1-11-5z"
        fill="#176142"
        stroke="#0b3624"
        strokeWidth="1"
      />
      <path d="M2 4C20 4 34 6 48 6" fill="none" stroke="#3aa877" strokeWidth="1.2" opacity=".75" />
    </g>
  );
}

export function HollyDivider({ className = "" }) {
  return (
    <svg className={`ch-holly ${className}`} viewBox="0 0 120 40" aria-hidden="true">
      <HollyLeaf rot={-168} x={60} y={22} s={0.62} />
      <HollyLeaf rot={-12} x={60} y={22} s={0.62} />
      <HollyLeaf rot={-90} x={60} y={20} s={0.48} />
      {[
        [54, 24],
        [63, 26],
        [59, 18.5],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4.1" fill="#B82933" />
          <circle cx={x - 1.2} cy={y - 1.3} r="1.2" fill="#fff" opacity=".7" />
        </g>
      ))}
    </svg>
  );
}

/* ═════════════ EMBLEM GARNISH (holly + velvet bow over 7-Years emblem) ═════════════ */
export function EmblemGarnish({ className = "" }) {
  return (
    <svg className={`ch-garnish ${className}`} viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="chBowRed" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#d93642" />
          <stop offset="1" stopColor="#8a1b24" />
        </linearGradient>
      </defs>
      <g transform="translate(150 10)">
        <HollyLeaf rot={-172} x={-4} y={8} s={0.78} />
        <HollyLeaf rot={-8} x={4} y={8} s={0.78} />
        <HollyLeaf rot={-132} x={-8} y={10} s={0.55} />
        <HollyLeaf rot={-48} x={8} y={10} s={0.55} />
        {[
          [-6, 14],
          [3, 16],
          [-1, 8],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4.6" fill="#B82933" />
            <circle cx={x - 1.4} cy={y - 1.5} r="1.4" fill="#fff" opacity=".7" />
          </g>
        ))}
        <path d="M0 14C-16-5-36 0-32 14c3 10 22 6 32 0z" fill="url(#chBowRed)" />
        <path d="M0 14C16-5 36 0 32 14c-3 10-22 6-32 0z" fill="#9f2029" />
        <path d="M-4 18l-13 24 8-3 5 11zM4 18l13 24-8-3-5 11z" fill="#b42731" />
        <circle cx="0" cy="14" r="5.5" fill="#d23843" />
      </g>
    </svg>
  );
}
