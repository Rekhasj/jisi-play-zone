// Big-head, laughing kids for the name board: the sister (pink dungaree dress, side ponytail)
// jumping, and the brother (teal star T-shirt) running. Original flat SVG cartoons.
import type { ReactNode } from "react";

const SKIN = "#ffd2b0";
const SKIN_SHADE = "#f4b48e";
const HAIR = "#8a4a24";
const HAIR_LIGHT = "#b8703f";
const LINE = "#4a2512";

// A limb: dark outline stroke under a coloured stroke.
function Limb({ d, color = SKIN, w = 14 }: { d: string; color?: string; w?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={LINE} strokeWidth={w + 6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

// Open hand with spread fingers. Drawn pointing up, then rotated to follow the arm.
function Hand({ x, y, rot }: { x: number; y: number; rot: number }) {
  const fingers = "M-7 -4 L-12 -19 M-2.5 -7 L-4 -24 M2.5 -7 L4 -24 M7 -4 L11 -19 M9 4 L20 -2";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={fingers} fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" />
      <ellipse rx="12" ry="11" fill={SKIN} stroke={LINE} strokeWidth="3" />
      <path d={fingers} fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

// Sneaker pointing left (flip = pointing right).
function Shoe({ x, y, color, stripe, flip = false, rot = 0 }: { x: number; y: number; color: string; stripe: string; flip?: boolean; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-22 4 Q-24 -10 -8 -12 L10 -14 Q16 -4 16 6 Q-4 12 -22 4 Z" fill={color} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-23 4 Q-4 12 16 6" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M-23 4 Q-4 12 16 6" fill="none" stroke={LINE} strokeWidth="1.5" />
      <path d="M-6 -11 L-2 -4 M0 -12 L4 -5" stroke={stripe} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

// Laughing face. `cx` shifts the features for a 3/4 view.
function Face({ cx, cy }: { cx: number; cy: number }) {
  const eye = (x: number) => (
    <g key={x}>
      <ellipse cx={x} cy={cy} rx="12" ry="15" fill="#2a1a12" />
      <circle cx={x + 4} cy={cy - 6} r="5.5" fill="#fff" />
      <circle cx={x - 4} cy={cy + 6} r="2.4" fill="#fff" />
    </g>
  );
  return (
    <>
      <path
        d={`M${cx - 38} ${cy - 26} Q${cx - 26} ${cy - 34} ${cx - 14} ${cy - 28} M${cx + 14} ${cy - 28} Q${cx + 26} ${cy - 34} ${cx + 38} ${cy - 26}`}
        fill="none"
        stroke={LINE}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {eye(cx - 25)}
      {eye(cx + 25)}
      <ellipse cx={cx - 46} cy={cy + 22} rx="13" ry="8" fill="#ff8a9e" opacity=".55" />
      <ellipse cx={cx + 46} cy={cy + 22} rx="13" ry="8" fill="#ff8a9e" opacity=".55" />
      <path d={`M${cx - 4} ${cy + 15} Q${cx} ${cy + 19} ${cx + 4} ${cy + 15}`} fill="none" stroke={SKIN_SHADE} strokeWidth="3" strokeLinecap="round" />
      {/* wide open laugh with teeth and tongue */}
      <path d={`M${cx - 20} ${cy + 26} Q${cx} ${cy + 64} ${cx + 20} ${cy + 26} Q${cx} ${cy + 32} ${cx - 20} ${cy + 26} Z`} fill="#8c1d2e" stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${cx - 16} ${cy + 29} Q${cx} ${cy + 34} ${cx + 16} ${cy + 29} L${cx + 14} ${cy + 35} Q${cx} ${cy + 39} ${cx - 14} ${cy + 35} Z`} fill="#fff" />
      <path d={`M${cx - 10} ${cy + 50} Q${cx} ${cy + 40} ${cx + 10} ${cy + 50} Q${cx} ${cy + 57} ${cx - 10} ${cy + 50} Z`} fill="#ff6f86" />
    </>
  );
}

function HeadBase({ ears }: { ears: [number, number][] }) {
  return (
    <>
      {ears.map(([x, y]) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx="11" ry="13" fill={SKIN} stroke={LINE} strokeWidth="3" />
          <path d={`M${x - 3} ${y - 5} Q${x + 3} ${y} ${x - 3} ${y + 5}`} fill="none" stroke={SKIN_SHADE} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx="150" cy="112" rx="72" ry="67" fill={SKIN} stroke={LINE} strokeWidth="3.5" />
    </>
  );
}

function Svg({ children, className }: { children: ReactNode; className: string }) {
  return (
    <svg viewBox="10 20 280 330" className={className} aria-hidden>
      {children}
    </svg>
  );
}

export function BoardGirl({ className = "" }: { className?: string }) {
  return (
    <Svg className={className}>
      {/* side ponytail with a pink scrunchie */}
      <path d="M92 66 Q36 52 24 104 Q16 146 46 172 Q40 140 58 120 Q74 104 96 98 Z" fill={HAIR} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 74 Q38 90 36 126 M76 80 Q56 100 54 128" fill="none" stroke={HAIR_LIGHT} strokeWidth="4" strokeLinecap="round" />

      {/* legs: one kicked back, one landing */}
      <Limb d="M136 268 Q108 300 76 300" />
      <Shoe x={62} y={300} color="#ec4899" stripe="#fff" rot={10} />
      <Limb d="M166 270 L178 322" />
      <Shoe x={190} y={330} color="#ec4899" stripe="#fff" flip />

      {/* arms spread wide */}
      <Limb d="M120 198 Q88 206 58 192" />
      <Hand x={50} y={188} rot={-70} />
      <Limb d="M182 196 Q214 178 236 148" />
      <Hand x={242} y={140} rot={35} />

      {/* white T-shirt with puffy sleeves */}
      <path d="M128 184 Q150 176 172 184 L170 222 H130 Z" fill="#fff" stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="120" cy="196" rx="14" ry="12" fill="#fff" stroke={LINE} strokeWidth="3" />
      <ellipse cx="181" cy="194" rx="14" ry="12" fill="#fff" stroke={LINE} strokeWidth="3" />
      {/* pink dungaree dress */}
      <path d="M134 184 L138 206 M166 184 L162 206" stroke="#ec4899" strokeWidth="8" strokeLinecap="round" />
      <path d="M132 204 H168 L170 232 H130 Z" fill="#ec4899" stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M141 212 H159 V224 Q150 228 141 224 Z" fill="#f472b6" stroke={LINE} strokeWidth="2" />
      <circle cx="137" cy="208" r="3" fill="#fde68a" />
      <circle cx="163" cy="208" r="3" fill="#fde68a" />
      <path d="M128 228 H172 L208 270 Q150 290 92 270 Z" fill="#ec4899" stroke={LINE} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M138 234 L118 274 M150 234 V282 M162 234 L182 274" stroke="#c81e6e" strokeWidth="2.5" strokeLinecap="round" opacity=".55" />
      <path d="M96 268 Q150 286 204 268" fill="none" stroke="#f9a8d4" strokeWidth="4" strokeLinecap="round" />

      <rect x="141" y="170" width="18" height="16" fill={SKIN} />
      <HeadBase ears={[[222, 122]]} />
      {/* hair with side-swept bangs */}
      <path d="M78 120 Q68 38 150 36 Q232 38 224 122 Q216 86 194 74 Q176 98 132 88 Q108 84 96 98 Q84 108 78 120 Z" fill={HAIR} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M110 52 Q140 40 176 46 M188 58 Q206 70 212 92" fill="none" stroke={HAIR_LIGHT} strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(94 70) rotate(-20)">
        <ellipse cx="-13" rx="13" ry="9" fill="#f472b6" stroke={LINE} strokeWidth="2.5" />
        <ellipse cx="13" rx="13" ry="9" fill="#f472b6" stroke={LINE} strokeWidth="2.5" />
        <circle r="7" fill="#ec4899" stroke={LINE} strokeWidth="2.5" />
      </g>
      {/* lashes */}
      <path d="M190 100 L198 94 M128 100 L120 94" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      <Face cx={157} cy={110} />
    </Svg>
  );
}

export function BoardBoy({ className = "" }: { className?: string }) {
  return (
    <Svg className={className}>
      {/* legs: running — front leg forward (left), back leg kicked up */}
      <Limb d="M134 282 Q114 302 100 326" />
      <Shoe x={88} y={330} color="#2563eb" stripe="#facc15" />
      <Limb d="M168 282 Q196 306 226 288" />
      <Shoe x={242} y={280} color="#2563eb" stripe="#facc15" flip rot={-30} />

      {/* denim shorts */}
      <path d="M116 250 H184 L190 288 H158 L150 272 L142 288 H110 Z" fill="#2f5fb3" stroke={LINE} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M150 254 V270" stroke="#1e3a8a" strokeWidth="2.5" />

      {/* arms spread wide */}
      <Limb d="M118 198 Q88 186 66 158" />
      <Hand x={60} y={150} rot={-38} />
      <Limb d="M182 198 Q214 188 238 162" />
      <Hand x={244} y={154} rot={45} />

      {/* teal T-shirt with a white star */}
      <path
        d="M120 186 Q150 176 180 186 L200 200 L190 218 L184 214 L186 254 H114 L116 214 L110 218 L100 200 Z"
        fill="#1ab6c9"
        stroke={LINE}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M136 184 Q150 196 164 184" fill="none" stroke="#0e8193" strokeWidth="5" strokeLinecap="round" />
      <path d="M150 204 L156.5 218.5 L172 220 L160.5 230.5 L163.5 246 L150 238 L136.5 246 L139.5 230.5 L128 220 L143.5 218.5 Z" fill="#fff" />

      <rect x="141" y="170" width="18" height="16" fill={SKIN} />
      <HeadBase ears={[[78, 122], [222, 122]]} />
      {/* messy hair */}
      <path
        d="M78 122 Q66 60 108 40 Q116 18 138 28 Q152 10 170 26 Q196 22 210 44 Q236 70 224 122 Q218 94 200 82 L194 98 L180 82 L168 100 L154 82 L140 100 L128 84 L116 98 Q96 96 78 122 Z"
        fill={HAIR}
        stroke={LINE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M120 46 Q146 36 176 42" fill="none" stroke={HAIR_LIGHT} strokeWidth="5" strokeLinecap="round" />
      <Face cx={143} cy={112} />
    </Svg>
  );
}
