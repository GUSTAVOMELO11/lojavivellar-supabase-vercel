/** Small kitchen illustrations for the grinder description. */
const illustrations = {
  recipe: (
    <>
      <path d="M7 38Q30 24 54 37L48 47H12Z" fill="#ffb64c"/>
      <path d="M30 34Q18 21 29 10Q39 23 30 34ZM34 32Q35 17 53 17Q52 32 34 32Z" stroke="#476039" fill="#8fbc60"/>
      <path d="m32 35 13-12M29 20l2 13" stroke="#476039"/>
      <path d="M7 46Q3 36 16 28Q25 21 34 31Q44 46 24 49Q11 52 7 46Z" fill="#ffe3c3"/>
      <path d="M11 43Q8 38 19 31Q27 26 32 37Q35 44 22 45Q13 47 11 43Z" fill="#ed7661"/>
      <ellipse cx="25" cy="36" rx="3.5" ry="3" fill="#fff3d8"/>
      <g transform="rotate(-12 43 45)">
        <path d="m28 42-4-4-2 7 6-1m25 0 6-3v7l-6-2" fill="#ffae4c"/>
        <path d="M27 39Q30 35 35 38Q42 42 49 39C57 36 59 47 52 50Q40 56 28 48Q23 45 27 39Z" fill="#f78144"/>
        <path d="M31 41q7 5 15 3" stroke="#ffdec0"/>
      </g>
    </>
  ),
  funnel: (
    <g transform="rotate(34 32 32)">
      <path d="M11 16h42L37 34v20q-5 4-10 0V34Z" fill="#f89044"/>
      <ellipse cx="32" cy="16" rx="21" ry="7" fill="#ffcc91"/>
      <ellipse cx="32" cy="16" rx="15" ry="3" fill="#a94c12"/>
      <path d="m22 26 9 8v16" stroke="#ffe5b7" strokeWidth="3"/>
    </g>
  ),
  pusher: (
    <g transform="rotate(34 32 32)">
      <rect x="22" y="19" width="20" height="36" rx="5" fill="#d1dce1"/>
      <path d="M27 25v24" stroke="white" strokeWidth="3"/>
      <path d="M22 48q10 4 20 0" stroke="#657685"/>
      <rect x="15" y="11" width="34" height="11" rx="5" fill="#ff964b"/>
      <path d="M21 15h12" stroke="#fff3cf"/>
    </g>
  ),
};

export function GrinderArt({ kind }: { kind: keyof typeof illustrations }) {
  return (
    <svg aria-hidden="true" width="52" height="52" viewBox="0 0 64 64" fill="none" stroke="#71381f" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {illustrations[kind]}
    </svg>
  );
}
