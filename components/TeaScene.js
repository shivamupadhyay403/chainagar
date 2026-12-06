// Illustrated kulhad of masala chai with animated steam. Pure SVG, no image file needed.
export default function TeaScene() {
  return (
    <svg viewBox="0 0 400 440" role="img" aria-label="A clay kulhad of hot masala chai with steam rising">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6b73c" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#ee7a1f" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ee7a1f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="clay" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7a3412" />
          <stop offset="35%" stopColor="#c8652a" />
          <stop offset="65%" stopColor="#b5551f" />
          <stop offset="100%" stopColor="#6a2b0e" />
        </linearGradient>
        <linearGradient id="chai" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4a867" />
          <stop offset="100%" stopColor="#b97a39" />
        </linearGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2c22" />
          <stop offset="100%" stopColor="#1d1510" />
        </linearGradient>
      </defs>

      <circle className="glow" cx="200" cy="215" r="190" fill="url(#glow)" />

      {/* steam */}
      <g className="steam">
        <path d="M160 150 C140 120 180 105 160 72 C150 55 165 40 160 28" />
        <path d="M200 140 C180 108 224 92 200 58 C190 40 206 26 200 12" />
        <path d="M242 150 C222 120 262 105 242 72 C232 55 247 40 242 28" />
      </g>

      {/* sparkles */}
      <g fill="#f6b73c">
        <path className="spark" d="M70 120 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5z" />
        <path className="spark" d="M335 170 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z" />
        <path className="spark" d="M95 300 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
      </g>

      {/* plate */}
      <ellipse cx="200" cy="384" rx="150" ry="30" fill="url(#plate)" stroke="#f6b73c" strokeOpacity="0.45" />
      <ellipse cx="200" cy="380" rx="112" ry="20" fill="none" stroke="#f6b73c" strokeOpacity="0.2" />

      {/* cup + chai (floats gently) */}
      <g className="cup">
        <path d="M108 196 C116 262 128 328 140 366 C176 384 224 384 260 366 C272 328 284 262 292 196 Z" fill="url(#clay)" />
        {/* clay ridges + highlight */}
        <path d="M118 248 C170 262 230 262 282 248" fill="none" stroke="#5a230a" strokeOpacity="0.45" strokeWidth="3" />
        <path d="M126 300 C172 314 228 314 274 300" fill="none" stroke="#5a230a" strokeOpacity="0.4" strokeWidth="3" />
        <path d="M134 215 C140 270 150 320 158 350" fill="none" stroke="#ffd7a8" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
        {/* rim */}
        <ellipse cx="200" cy="196" rx="92" ry="22" fill="#8a3d15" />
        <ellipse cx="200" cy="196" rx="92" ry="22" fill="none" stroke="#e08a47" strokeWidth="3" />
        {/* chai surface */}
        <ellipse cx="200" cy="199" rx="80" ry="16" fill="url(#chai)" />
        <ellipse className="ripple" cx="190" cy="199" rx="46" ry="8" fill="none" stroke="#fff0d4" strokeOpacity="0.55" strokeWidth="2" />
        <ellipse cx="170" cy="196" rx="16" ry="3.5" fill="#fff0d4" fillOpacity="0.35" />
        {/* chai-stained rim drip */}
        <path d="M250 205 C252 222 252 232 249 240" fill="none" stroke="#c88a4a" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.8" />
      </g>

      {/* loose ingredients on the plate */}
      <g>
        {/* cardamom pods */}
        <ellipse cx="82" cy="388" rx="12" ry="6" transform="rotate(-18 82 388)" fill="#8fa35a" />
        <ellipse cx="102" cy="396" rx="11" ry="5.5" transform="rotate(12 102 396)" fill="#7f9250" />
        {/* ginger piece */}
        <path d="M296 392 q10 -14 24 -6 q12 6 6 16 q-10 8 -22 2 q-9 -4 -8 -12z" fill="#d9b26a" />
        {/* cinnamon stick */}
        <rect x="318" y="372" width="46" height="9" rx="4.5" transform="rotate(-24 318 372)" fill="#a0522d" />
      </g>
    </svg>
  );
}
