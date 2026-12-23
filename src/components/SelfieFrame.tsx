// Selfie photo frame, 3 x 2.5 ft (400 px = 1 ft): a cloud-shaped board in the website colours, with four kids playing around the window.
// The white around the board is cut away. The grey window is cut out along the pink dashed line,
// so nothing inside it is printed for real, and no cartoon crosses that line.
import type { ReactNode } from "react";
import { SunFace } from "./Illustrations";
import { JiSiWordmark } from "./Wordmark";

const INK = "var(--color-ink)";
const SUN = "var(--color-sun)";
const SUN_DARK = "var(--color-sun-dark)";
const CORAL = "var(--color-cherry)";
const CORAL_DARK = "var(--color-cherry-dark)";
const MINT = "var(--color-sky)";
const ORANGE = "var(--color-tangerine)";
const GREEN = "var(--color-grass)";
const BALL_COLORS = [CORAL, SUN, MINT, ORANGE, GREEN, "var(--color-brand-100)"];

// The cut-out: 800 px wide and 564 px tall in the middle = 2 x 1.4 ft, 2-3 kids standing close.
const WINDOW =
  "M200 304 Q200 250 254 245 Q600 211 946 245 Q1000 250 1000 304 L1000 732 Q1000 792 940 792 L260 792 Q200 792 200 732 Z";

// Round bumps that give the board its cloud shape: x, y, radius.
const BUMPS: [number, number, number][] = [
  [330, 138, 92], [470, 112, 96], [620, 104, 98], [770, 112, 94], [900, 138, 84],
  [92, 270, 84], [84, 400, 78], [80, 530, 76], [80, 660, 76], [86, 790, 80],
  [1106, 300, 84], [1116, 430, 78], [1120, 560, 76], [1120, 690, 76], [1112, 810, 80],
];

// Bushes along the bottom: x, y, radius, light or dark green.
const BUSHES: [number, number, number, string][] = [
  [470, 940, 52, GREEN], [900, 936, 54, GREEN], [1000, 930, 60, GREEN], [1066, 940, 52, GREEN], [1130, 930, 58, GREEN],
];

// Balls of the pool, back row first: x, y, radius.
const BALLS: [number, number, number][] = [
  [36, 904, 25], [84, 896, 26], [134, 894, 26], [184, 904, 25], [446, 922, 23],
  [26, 944, 23], [68, 940, 26], [118, 938, 27], [168, 942, 26], [218, 944, 26], [268, 946, 26], [318, 948, 25], [366, 946, 26], [414, 948, 25], [458, 958, 20],
  [48, 974, 21], [94, 976, 21], [142, 976, 21], [192, 977, 21], [242, 977, 21], [292, 977, 21], [342, 977, 21], [390, 977, 21], [434, 978, 19],
];

function Kid({ name, x, y, w, rotate = 0 }: { name: string; x: number; y: number; w: number; rotate?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/${name}.webp`} alt="" className="absolute max-w-none" style={{ left: x, top: y, width: w, transform: `rotate(${rotate}deg)` }} />;
}

function Layer({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 1200 1000" className="absolute inset-0 h-full w-full" aria-hidden>
      {children}
    </svg>
  );
}

function StarShape({ x, y, r, color = SUN }: { x: number; y: number; r: number; color?: string }) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.48 : r;
    return `${(x + d * Math.cos(a)).toFixed(1)},${(y + d * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return <polygon points={points} fill={color} stroke={color} strokeWidth={r * 0.2} strokeLinejoin="round" />;
}

// children: the tagline and the "Tag us" line, bottom centre.
export function SelfieFrame({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 bg-white">
      <Layer>
        <defs>
          <linearGradient id="selfie-board" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
            <stop offset="0" stopColor="#0f766e" />
            <stop offset="0.55" stopColor="#11998e" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>

        {/* rainbow at the top right corner; its lower part is behind the board */}
        {[CORAL, ORANGE, SUN, GREEN, MINT].map((c, i) => (
          <circle key={c} cx="1064" cy="178" r={122 - i * 16} fill={c} />
        ))}
        <circle cx="1064" cy="178" r="42" fill="var(--color-sky-soft)" />

        {/* the board */}
        <g fill="url(#selfie-board)">
          <rect x="70" y="190" width="1060" height="786" rx="60" />
          <rect x="280" y="120" width="680" height="110" />
          {BUMPS.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
        {BUSHES.map(([x, y, r, c]) => (
          <circle key={x} cx={x} cy={y} r={r} fill={c} />
        ))}
        <rect x="380" y="926" width="790" height="60" rx="30" fill={GREEN} />

        {([[60, 262, 15, SUN], [140, 296, 9, "#fff"], [44, 352, 9, "#fff"], [130, 376, 14, CORAL], [1140, 330, 9, "#fff"], [1066, 366, 14, SUN], [1150, 412, 11, CORAL]] as [number, number, number, string][]).map(([x, y, r, c]) => (
          <StarShape key={`${x}-${y}`} x={x} y={y} r={r} color={c} />
        ))}

        {/* trampoline: legs, rim, mat, and the jumper's shadow */}
        <path d="M992 868 L980 958 M1168 868 L1180 958 M1080 880 L1080 966" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <ellipse cx="1080" cy="866" rx="116" ry="34" fill={CORAL_DARK} />
        <ellipse cx="1080" cy="858" rx="116" ry="34" fill={CORAL} />
        <ellipse cx="1080" cy="857" rx="92" ry="22" fill={INK} />
        <ellipse cx="1092" cy="858" rx="46" ry="9" fill="#000" opacity="0.3" />
        {/* bounce lines */}
        <path d="M1046 826 Q1090 842 1140 826 M1066 806 Q1092 816 1120 806" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      </Layer>

      {/* our boy, in the air above the trampoline; his hand is behind the window's rim, holding on */}
      <Kid name="jump-boy" x={1013} y={438} w={175} />

      <Layer>
        {/* the window: yellow rim, then the cut-out */}
        <path d={WINDOW} fill={SUN} stroke={SUN} strokeWidth="52" strokeLinejoin="round" />
        <path d={WINDOW} fill="#fff" stroke="#fff" strokeWidth="14" strokeLinejoin="round" />
        <path d={WINDOW} fill="#e5e7eb" stroke="#ec008c" strokeWidth="4" strokeDasharray="12 8" />
        <g fill="#6b7280" textAnchor="middle" className="font-sans" fontWeight="700">
          <text x="600" y="505" fontSize="50">✂ CUT OUT THIS AREA</text>
          <text x="600" y="555" fontSize="28">Cut along the pink dashed line · window 2 ft × 1.4 ft</text>
        </g>

        {/* title */}
        <path id="selfie-line" d="M300 172 Q630 118 970 172" fill="none" />
        <text className="font-display" fontWeight="800" textAnchor="middle" fill="#fff">
          <textPath href="#selfie-line" startOffset="50%">
            <tspan fontSize="68">Fun Time at </tspan>
            <tspan fontSize="112" fill={SUN}>JiSi!</tspan>
          </textPath>
        </text>

        {/* cloud for the logo */}
        <path
          d="M64 210 C10 210 0 142 50 128 C44 72 104 44 140 72 C166 20 244 28 254 80 C308 74 326 138 290 166 C294 204 264 216 238 210 Z"
          fill="#fff" stroke={MINT} strokeWidth="9" strokeLinejoin="round"
        />

        {/* slide seen from the front: rails, and the chute that comes down towards us into the balls */}
        <path d="M44 628 L18 910 M150 628 L182 910" stroke={CORAL} strokeWidth="20" strokeLinecap="round" />
        <path d="M44 640 Q97 616 150 640 L182 930 L18 930 Z" fill={SUN} />
        <path d="M66 700 L52 930 L148 930 L130 700 Z" fill={SUN_DARK} opacity="0.55" />
        <path d="M44 640 L18 910 M150 640 L182 910" stroke={CORAL} strokeWidth="14" strokeLinecap="round" />
      </Layer>

      <div className="absolute left-[60px] top-[94px] flex w-[220px] flex-col items-center leading-none">
        <div className="font-display text-[86px] leading-[0.8] text-grape">
          <JiSiWordmark />
        </div>
        <div className="mt-[8px] text-[23px] font-extrabold uppercase tracking-[0.14em] text-cherry">Play Zone</div>
      </div>
      <SunFace className="absolute left-[1019px] top-[128px] w-[90px]" />

      <Kid name="sit-girl" x={6} y={436} w={178} />
      <Kid name="friend-girl" x={196} y={820} w={128} rotate={-3} />
      <Kid name="friend-boy" x={322} y={820} w={128} rotate={3} />

      <Layer>
        {BALLS.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={BALL_COLORS[(i * 5 + Math.floor(i / 6) * 2) % 6]} stroke="#fff" strokeWidth="3" />
            <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.26} ry={r * 0.17} fill="#fff" opacity="0.8" transform={`rotate(-35 ${x - r * 0.35} ${y - r * 0.4})`} />
          </g>
        ))}
      </Layer>
      <div className="absolute left-[486px] top-[840px] flex w-[460px] flex-col items-center gap-[12px]">{children}</div>
    </div>
  );
}
