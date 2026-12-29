const stitches = {
  straight: "M8 24h6m5 0h6m5 0h6m5 0h7",
  zigzag: "M8 30l5-12 5 12 5-12 5 12 5-12 5 12 5-12 5 12",
  loop: "M8 24q10-15 20 0t20 0q-10-15-20 0T8 24Z",
};

export function StitchSample({ kind }: { kind: keyof typeof stitches }) {
  return (
    <svg
      aria-hidden="true"
      width="56"
      height="48"
      viewBox="0 0 56 48"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="5" width="54" height="38" rx="8" fill="#f6e4ca" stroke="#c8966c" />
      <path d="M7 12h42M7 36h42" stroke="#af8767" strokeDasharray="2 3" />
      <path d={stitches[kind]} stroke="#593124" strokeWidth="2.2" />
    </svg>
  );
}
