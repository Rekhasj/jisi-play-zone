// Birthday poster for the pin board, A4 (1080 px = 210 mm). One sheet per birthday child:
// their 4 x 6 inch photo is pinned on the white frame and the name is written on the cake with a marker.
import type { ReactNode } from "react";
import { WhatsAppIcon } from "./ui";

const INK = "var(--color-ink)";
const SUN = "var(--color-sun)";
const CORAL = "var(--color-cherry)";
const MINT = "var(--color-sky)";
const ORANGE = "var(--color-tangerine)";
const GREEN = "var(--color-grass)";

// 4 x 6 inch photo at true size: 101.6 x 152.4 mm.
const PHOTO = { x: 279, y: 446, w: 522, h: 784 };
const CAKE_TOP = 1236;

// Balloons beside the photo: x, y, radius, colour.
const BALLOONS: [number, number, number, string][] = [
  [78, 640, 50, SUN], [190, 600, 56, CORAL], [128, 740, 52, MINT],
  [1000, 560, 50, SUN], [890, 530, 54, CORAL], [948, 664, 52, MINT],
];

// Confetti: x, y, turn, colour.
const CONFETTI: [number, number, number, string][] = [
  [60, 210, 25, SUN], [150, 300, -30, CORAL], [70, 420, 60, "#fff"], [215, 190, 70, MINT], [200, 470, 15, SUN],
  [1015, 220, -25, CORAL], [930, 180, 40, SUN], [1010, 400, -60, "#fff"], [940, 310, 20, MINT], [866, 430, -15, ORANGE],
  [236, 850, 40, "#fff"], [40, 850, -20, ORANGE], [1040, 780, 35, SUN], [850, 780, -40, "#fff"],
];

// Wavy icing that drips over the top edge of the cake: how far each drip hangs, right to left.
const DRIPS = [60, 84, 56, 78, 60, 88, 56, 80, 60, 84, 56, 76];
const ICING = `M0 ${CAKE_TOP + 20} V${CAKE_TOP} H1080 V${CAKE_TOP + 20} ${DRIPS.map((d) => `q-45 ${d} -90 0`).join(" ")} Z`;

function Candle({ x, h, color }: { x: number; h: number; color: string }) {
  const top = CAKE_TOP - h;
  return (
    <g>
      <rect x={x - 11} y={top} width="22" height={h + 10} rx="6" fill={color} />
      <path d={`M${x - 11} ${top + 34} l22 -14 v9 l-22 14 Z M${x - 11} ${top + 68} l22 -14 v9 l-22 14 Z`} fill="#fff" />
      <path d={`M${x} ${top} v-12`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d={`M${x} ${top - 58} q22 28 0 48 q-22 -20 0 -48 Z`} fill={ORANGE} />
      <path d={`M${x} ${top - 38} q10 14 0 26 q-10 -12 0 -26 Z`} fill={SUN} />
    </g>
  );
}

function Line({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-end gap-[12px] ${className}`}>
      <span className="shrink-0 font-display text-[38px] leading-none text-ink">{label}</span>
      <span className="mb-[4px] flex-1 border-b-[3px] border-dotted border-ink/60" />
    </div>
  );
}

// children: the bunting and the logo, at the top.
export function BirthdayPoster({ phone, children }: { phone: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0">
      {children}

      <h1 className="absolute inset-x-0 top-[182px] text-center font-display leading-none text-white [text-shadow:0_4px_0_rgb(18_53_91/0.3)]">
        <span className="block text-[54px]">We&apos;re celebrating</span>
        <span className="-mt-[2px] block text-[120px] leading-[0.95] text-sun">Birthdays</span>
        <span className="mt-[4px] block text-[54px]">right here at JiSi!</span>
      </h1>

      <svg viewBox="0 0 1080 1527" className="absolute inset-0 h-full w-full" aria-hidden>
        {CONFETTI.map(([x, y, t, c]) => (
          <rect key={`${x}-${y}`} x={x - 7} y={y - 15} width="14" height="30" rx="7" fill={c} transform={`rotate(${t} ${x} ${y})`} />
        ))}
        {BALLOONS.map(([x, y, r, c]) => (
          <g key={`${x}-${y}`}>
            {/* the strings go behind the photo frame */}
            <path d={`M${x} ${y + r * 1.2} Q${x < 540 ? x - 10 : x + 10} ${y + 190} ${x < 540 ? 268 : 812} ${960}`} fill="none" stroke="#fff" strokeWidth="3" opacity="0.7" />
            <path d={`M${x - 9} ${y + r * 1.32} L${x + 9} ${y + r * 1.32} L${x} ${y + r * 1.12} Z`} fill={c} />
            <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill={c} />
            <ellipse cx={x - r * 0.36} cy={y - r * 0.5} rx={r * 0.16} ry={r * 0.28} fill="#fff" opacity="0.6" transform={`rotate(25 ${x - r * 0.36} ${y - r * 0.5})`} />
          </g>
        ))}
        <Candle x={222} h={120} color={MINT} />
      </svg>

      {/* our boy stands on the cake; his other hand is behind the frame, holding it */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/jump-boy.webp" alt="" className="absolute max-w-none" style={{ left: 806, top: 806, width: 222 }} />

      {/* the frame, with the spot for the photo at its true size */}
      <div
        className="absolute rounded-[18px] bg-white shadow-[0_14px_30px_rgb(18_53_91/0.35)]"
        style={{ left: PHOTO.x - 20, top: PHOTO.y - 20, width: PHOTO.w + 40, height: PHOTO.h + 40 }}
      />
      <div
        className="absolute flex flex-col items-center justify-center rounded-[6px] border-[3px] border-dashed border-grape/40 bg-sky-soft text-center font-display text-grape"
        style={{ left: PHOTO.x, top: PHOTO.y, width: PHOTO.w, height: PHOTO.h }}
      >
        <span className="text-[44px] leading-tight">Birthday star&apos;s<br />photo here</span>
        <span className="mt-[10px] font-sans text-[26px] font-semibold">4 × 6 inch photo</span>
      </div>

      <svg viewBox="0 0 1080 1527" className="absolute inset-0 h-full w-full" aria-hidden>
        <rect x="0" y={CAKE_TOP + 10} width="1080" height="300" fill={CORAL} />
        <path d={ICING} fill="#fde68a" />
        {[[70, 1410, MINT], [40, 1350, SUN], [1010, 1410, SUN], [1042, 1350, GREEN]].map(([x, y, c]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill={c as string} />
        ))}
      </svg>

      {/* our girl sits on the edge of the cake */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sit-girl.webp" alt="" className="absolute max-w-none" style={{ left: 14, top: 960, width: 206 }} />

      <div className="absolute left-[236px] top-[1302px] flex h-[144px] w-[750px] flex-col justify-between rounded-[28px] bg-white px-[30px] pb-[20px] pt-[22px]">
        <Line label="Happy Birthday" />
        <div className="flex gap-[24px]">
          <Line label="Turning" className="flex-1" />
          <Line label="Date" className="flex-[1.5]" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-[68px] items-center justify-center gap-[14px] bg-ink font-display text-[31px] leading-none text-white">
        Celebrate your birthday here too!
        <WhatsAppIcon className="h-[36px] w-[36px] text-[#25d366]" />
        <span className="text-sun">{phone}</span>
      </div>
    </div>
  );
}
