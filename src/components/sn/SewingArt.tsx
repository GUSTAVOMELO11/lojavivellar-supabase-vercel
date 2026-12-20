const features = {
  spool: (
    <g transform="rotate(24 32 32)">
      <rect x="20" y="14" width="24" height="36" rx="3" fill="#ff9250" />
      <path d="M21 23l22-5M21 29l22-5M21 35l22-5M21 41l22-5M21 47l22-5" stroke="#b54a16" />
      <path d="M25 23v19" stroke="#ffe8c4" strokeWidth="3" />
      <rect x="16" y="10" width="32" height="7" rx="3" fill="#ffdda1" />
      <rect x="16" y="47" width="32" height="7" rx="3" fill="#ffdda1" />
      <path d="M44 35c14 1 8-17 14-15" stroke="#cf5011" />
    </g>
  ),
  speed: (
    <>
      <path d="M13 48a24 24 0 1 1 38 0Z" fill="#f3cbb0" />
      <path d="M17 44a19 19 0 1 1 30 0Z" fill="#fffbf2" />
      <path d="M17 33h3m1-11 3 3m8-7v4m12 0-3 3m6 8h-3" />
      <path d="M32 37 42 25 29 34Z" fill="#ff863d" stroke="#bd4507" />
      <circle cx="31" cy="36" r="3.5" fill="#ff9d54" />
      <path d="M22 52h20" />
    </>
  ),
  light: (
    <>
      <path d="M32 5v5M14 12l4 4M6 29h6m40 0h6M46 16l4-4" stroke="#eb740e" strokeWidth="3" />
      <path d="M25 45c0-6-9-7-9-17a16 16 0 0 1 32 0c0 10-9 11-9 17Z" fill="#ffd568" />
      <path d="M30 44v-9c0-6-9-6-6-1 2 3 14 3 16 0 3-5-6-5-6 1v9" stroke="#a65321" />
      <path d="M22 26q1-6 7-8" stroke="white" strokeWidth="3" />
      <path d="M25 45h14v7l-4 4h-6l-4-4Z" fill="#d8c7ee" />
      <path d="M25 50h14" />
    </>
  ),
};

export function SewingArt({ kind }: { kind: keyof typeof features }) {
  return (
    <svg aria-hidden="true" width="52" height="52" viewBox="0 0 64 64" stroke="#643520" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {features[kind]}
    </svg>
  );
}

const stitches = {
  straight: "M8 24h6m5 0h6m5 0h6m5 0h7",
  zigzag: "M8 30l5-12 5 12 5-12 5 12 5-12 5 12 5-12 5 12",
  loop: "M8 24q10-15 20 0t20 0q-10-15-20 0T8 24Z",
};

export function StitchSample({ kind }: { kind: keyof typeof stitches }) {
  return (
    <svg aria-hidden="true" width="56" height="48" viewBox="0 0 56 48" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="5" width="54" height="38" rx="8" fill="#fff1e3" stroke="#efc6a6" />
      <path d="M7 12h42M7 36h42" stroke="#dfa477" strokeDasharray="2 3" />
      <path d={stitches[kind]} stroke="#ba490c" strokeWidth="2.2" />
    </svg>
  );
}
