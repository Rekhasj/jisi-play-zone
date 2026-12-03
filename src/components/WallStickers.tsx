// Wall stickers for inside the play zone: balloon wings photo spot (+ floor sticker),
// "My Happy Day at JiSi" photo frame, and a giraffe height chart. Website colours.
// The wings, kids and giraffe are our own ChatGPT art, traced to vector (public/stickers/*.svg) so they print sharp at any size.
import { Star } from "./ui";
import { JiSiWordmark } from "./Wordmark";

const INK = "var(--color-ink)";
const TEAL = "var(--color-brand-bright)";
const DEEP = "var(--color-grape)";
const CORAL = "var(--color-cherry)";
const SUN = "var(--color-sun)";

/* ---------- small shared bits ---------- */

function Sparkle({
  x,
  y,
  d,
  color,
}: {
  x: number;
  y: number;
  d: number;
  color: string;
}) {
  return (
    <div
      className="absolute"
      style={{ left: x - d / 2, top: y - d / 2, width: d, height: d }}
    >
      <Star className="h-full w-full" color={color} />
    </div>
  );
}

function SoftCloud({ x, y, w, bold = false }: { x: number; y: number; w: number; bold?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 60"
      className="absolute h-auto"
      style={{ left: x, top: y, width: w }}
      aria-hidden
    >
      <path
        d="M20 52 Q2 52 6 38 Q8 26 24 28 Q26 10 46 12 Q58 0 74 12 Q94 8 96 28 Q116 28 114 42 Q112 54 96 52 Z"
        fill={bold ? TEAL : "#b9e6e1"}
        stroke={bold ? INK : "none"}
        strokeWidth={bold ? 3.5 : 0}
        strokeLinejoin="round"
      />
      <path
        d="M30 30 Q34 18 48 20 Q58 10 70 20"
        fill="none"
        stroke="#fff"
        strokeOpacity=".7"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The round teal JiSi badge (white name, coral balloons). */
function JiSiBadge({ x, y, d }: { x: number; y: number; d: number }) {
  return (
    <div
      className="absolute grid place-items-center rounded-full bg-grape"
      style={{
        left: x - d / 2,
        top: y - d / 2,
        width: d,
        height: d,
        border: `${d * 0.035}px solid #fff`,
        boxShadow: `0 0 0 ${d * 0.012}px #12355b`,
      }}
    >
      <div
        className="font-display text-white"
        style={{ fontSize: d * 0.4, lineHeight: 0.8, paddingTop: d * 0.11 }}
      >
        <JiSiWordmark />
      </div>
    </div>
  );
}

/** "Play · Shop · Celebrate" bent along an arc (centre cx,cy, radius r). */
function ArcTagline({
  cx,
  cy,
  r,
  size,
  id,
}: {
  cx: number;
  cy: number;
  r: number;
  size: number;
  id: string;
}) {
  const a0 = (194 * Math.PI) / 180;
  const a1 = (346 * Math.PI) / 180;
  const p = `M${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`;
  return (
    <svg
      className="absolute inset-0 h-full w-full overflow-visible"
      aria-hidden
    >
      <defs>
        <path id={id} d={p} />
      </defs>
      <text
        className="font-display"
        fontWeight="800"
        fontSize={size}
        textAnchor="middle"
        stroke="#fff"
        strokeWidth={size * 0.16}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        <textPath href={`#${id}`} startOffset="50%">
          <tspan fill={DEEP}>Play</tspan>
          <tspan fill="#94a3b8"> · </tspan>
          <tspan fill={CORAL}>Shop</tspan>
          <tspan fill="#94a3b8"> · </tspan>
          <tspan fill="var(--color-sun-dark)">Celebrate</tspan>
        </textPath>
      </text>
    </svg>
  );
}

/** One traced artwork from public/stickers, placed by its left/top and width. */
function Art({
  name,
  x,
  y,
  w,
  flip = false,
  clip,
}: {
  name: string;
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  /** CSS inset() to show only part of the art, e.g. a hand drawn over the frame */
  clip?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/stickers/${name}.svg`}
      alt=""
      className="absolute h-auto max-w-none"
      style={{
        left: x,
        top: y,
        width: w,
        transform: flip ? "scaleX(-1)" : undefined,
        clipPath: clip ? `inset(${clip})` : undefined,
      }}
    />
  );
}

/* ---------- 1. balloon wings (6 ft wide) ---------- */

// where the empty circle sits inside wings.svg (traced 5930 × 4006): centre and outer diameter as fractions of the width
const WINGS = {
  w: 1200,
  top: 262,
  cx: 0.499,
  cy: 0.1986,
  d: 0.2678,
  aspect: 4006 / 5930,
};

export function WingsSticker() {
  const cx = WINGS.cx * WINGS.w;
  const cy = WINGS.top + WINGS.cy * WINGS.aspect * WINGS.w;
  const d = WINGS.d * WINGS.w;
  return (
    <>
      <SoftCloud x={30} y={200} w={170} />
      <SoftCloud x={1000} y={210} w={170} />
      <Sparkle x={190} y={110} d={46} color="var(--color-sun)" />
      <Sparkle x={1010} y={100} d={40} color="var(--color-cherry)" />
      <Sparkle x={300} y={250} d={30} color="var(--color-brand-bright)" />
      <Sparkle x={900} y={250} d={34} color="var(--color-sun)" />
      <Art name="wings" x={0} y={WINGS.top} w={WINGS.w} />
      <ArcTagline cx={cx} cy={cy} r={348} size={60} id="wings-arc" />
      <JiSiBadge x={cx} y={cy} d={d} />
      {/* sister and brother sit on the top edge of the circle, legs hanging outside it (like the reference) */}
      <Art name="sit-girl" x={cx - 251} y={cy - 268} w={152} />
      <Art name="sit-boy" x={cx + 101} y={cy - 267} w={148} />
    </>
  );
}

/* footprints for the floor sticker */
function Foot({
  x,
  y,
  flip = false,
}: {
  x: number;
  y: number;
  flip?: boolean;
}) {
  // right foot; flip for the left one (big toe on the inside)
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -1.45 : 1.45} 1.45)`}
      fill="#fff"
    >
      <path d="M2 0 C-22 0 -28 38 -22 68 C-17 96 -10 116 3 116 C17 116 21 96 20 70 C19 44 26 0 2 0 Z" />
      <ellipse cx="-12" cy="-14" rx="10" ry="12" />
      <circle cx="4" cy="-19" r="7.5" />
      <circle cx="16" cy="-14" r="6.5" />
      <circle cx="25" cy="-5" r="5.5" />
      <circle cx="30" cy="6" r="4.5" />
    </g>
  );
}

/** Round floor sticker in front of the wings (2 ft across). */
export function FloorSticker() {
  const r = 230;
  return (
    <svg
      viewBox="0 0 600 600"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <path
          id="floor-top"
          d={`M${300 - r} 300 A${r} ${r} 0 0 1 ${300 + r} 300`}
        />
        <path
          id="floor-bot"
          d={`M${300 - r - 18} 300 A${r + 18} ${r + 18} 0 0 0 ${300 + r + 18} 300`}
        />
      </defs>
      <circle cx="300" cy="300" r="292" fill={DEEP} />
      <circle
        cx="300"
        cy="300"
        r="270"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeDasharray="2 16"
        strokeLinecap="round"
      />
      <text
        className="font-display"
        fontWeight="800"
        fontSize="62"
        fill="#fff"
        textAnchor="middle"
      >
        <textPath href="#floor-top" startOffset="50%">
          Stand here &amp; fly!
        </textPath>
      </text>
      <text
        className="font-display"
        fontWeight="800"
        fontSize="62"
        fill={SUN}
        textAnchor="middle"
      >
        <textPath href="#floor-bot" startOffset="50%">
          Click a pic
        </textPath>
      </text>
      <Foot x={238} y={215} flip />
      <Foot x={362} y={215} />
      <g transform="translate(78 272) scale(1.2)">
        <path
          d="M25 3 L31 18 L47 19 L35 30 L39 46 L25 37 L11 46 L15 30 L3 19 L19 18 Z"
          fill={SUN}
        />
      </g>
      <g transform="translate(462 272) scale(1.2)">
        <path
          d="M25 3 L31 18 L47 19 L35 30 L39 46 L25 37 L11 46 L15 30 L3 19 L19 18 Z"
          fill={SUN}
        />
      </g>
    </svg>
  );
}

/* ---------- 2. photo frame (4 ft wide) ---------- */

/** Little "shine" dashes around a point: [angle°, colour] each, between radius r0 and r1. */
function Rays({ cx, cy, r0, r1, rays }: { cx: number; cy: number; r0: number; r1: number; rays: [number, string][] }) {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      {rays.map(([deg, c], i) => {
        const a = (deg * Math.PI) / 180;
        return (
          <path
            key={i}
            d={`M${cx + r0 * Math.cos(a)} ${cy + r0 * Math.sin(a)} L${cx + r1 * Math.cos(a)} ${cy + r1 * Math.sin(a)}`}
            stroke={c}
            strokeWidth="11"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

// the traced frame (frame.svg) is 1370.5 × 996.5 in the original picture; F maps original px → sticker px
const FR = { x: 170, y: 212, w: 860, ox: 82.75, oy: 9.75, ow: 1370.5 };
const fx = (ox: number) => FR.x + (ox - FR.ox) * (FR.w / FR.ow);
const fy = (oy: number) => FR.y + (oy - FR.oy) * (FR.w / FR.ow);

export function PhotoFrameSticker() {
  const girl = { w: 238, edge: 0.833 };
  const boy = { w: 182, edge: 0.07 };
  const gx = fx(125) + 10 - girl.edge * girl.w; // girl's flat side tucks just behind the frame's left edge
  const bx = fx(1410) - 10 - boy.edge * boy.w; // boy's flat side tucks behind the right edge
  const ribbon = `M${fx(300)} ${fy(245)} Q${fx(768)} ${fy(125)} ${fx(1236)} ${fy(245)}`;
  return (
    <>
      <SoftCloud x={40} y={70} w={210} bold />
      <SoftCloud x={950} y={190} w={190} bold />
      <SoftCloud x={30} y={800} w={180} bold />
      <Sparkle x={300} y={150} d={34} color="var(--color-cherry)" />
      <Sparkle x={150} y={235} d={30} color="var(--color-brand-bright)" />
      <Sparkle x={90} y={330} d={46} color="var(--color-sun)" />
      <Sparkle x={130} y={690} d={30} color="var(--color-cherry)" />
      <Sparkle x={880} y={95} d={34} color="var(--color-sun)" />
      <Sparkle x={1120} y={700} d={44} color="var(--color-sun)" />
      <Sparkle x={1090} y={830} d={30} color="var(--color-brand-bright)" />
      {/* kids peek out from behind the frame's sides */}
      <Art name="peek-girl" x={gx} y={356} w={girl.w} />
      <Art name="peek-boy" x={bx} y={376} w={boy.w} />
      <Art name="frame" x={FR.x} y={FR.y} w={FR.w} />
      {/* ...and hold the frame: their holding hands sit on top of it */}
      <Art name="peek-girl" x={gx} y={356} w={girl.w} clip="52% 6% 32% 77%" />
      <Art name="peek-boy" x={bx} y={376} w={boy.w} clip="52% 85% 29% 0%" />
      <svg viewBox="0 0 1200 1050" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="ribbon-line" d={ribbon} />
        </defs>
        <text className="font-display" fontWeight="800" fontSize="46" fill={INK} textAnchor="middle">
          <textPath href="#ribbon-line" startOffset="50%">
            My Happy Day at JiSi
          </textPath>
        </text>
        <text x="600" y="975" className="font-display" fontWeight="800" fontSize="82" textAnchor="middle">
          <tspan fill={DEEP}>Play</tspan>
          <tspan fill="#94a3b8"> · </tspan>
          <tspan fill={CORAL}>Shop</tspan>
          <tspan fill="#94a3b8"> · </tspan>
          <tspan fill="var(--color-sun-dark)">Celebrate</tspan>
        </text>
      </svg>
      <JiSiBadge x={600} y={112} d={190} />
      <Rays cx={600} cy={112} r0={116} r1={146} rays={[[145, CORAL], [180, TEAL], [215, SUN], [325, CORAL], [0, TEAL], [35, SUN]]} />
      <Rays cx={205} cy={948} r0={52} r1={82} rays={[[155, SUN], [180, CORAL], [205, TEAL]]} />
      <Rays cx={995} cy={948} r0={52} r1={82} rays={[[335, TEAL], [0, CORAL], [25, SUN]]} />
    </>
  );
}

/* ---------- 3. giraffe height chart (true scale: 200 px = 1 ft, bottom edge = floor) ---------- */

const FT = 200;
const H = 1200; // 6 ft

export function HeightChartSticker() {
  const barX = 336;
  const ticks = [];
  for (let inch = 0; inch <= 60; inch++) {
    const y = H - (inch * FT) / 12;
    const major = inch % 12 === 0;
    const half = inch % 6 === 0;
    ticks.push(
      <path
        key={`i${inch}`}
        d={`M${barX + 8} ${y} h${major ? 48 : half ? 30 : 16}`}
        stroke={DEEP}
        strokeWidth={major ? 5 : 3}
        strokeLinecap="round"
      />,
    );
    if (major && inch > 0)
      ticks.push(
        <text
          key={`l${inch}`}
          x={barX + 62}
          y={y + 12}
          className="font-display"
          fontWeight="800"
          fontSize="34"
          fill={DEEP}
        >
          {inch / 12} ft
        </text>,
      );
  }
  const cms = [];
  for (let cm = 10; cm <= 150; cm += 10) {
    const y = H - (cm / 30.48) * FT;
    cms.push(
      <path
        key={`c${cm}`}
        d={`M${barX - 2} ${y} h-14`}
        stroke={CORAL}
        strokeWidth="3"
        strokeLinecap="round"
      />,
    );
    if (cm % 20 === 0)
      cms.push(
        <text
          key={`ct${cm}`}
          x={barX - 20}
          y={y + 7}
          className="font-display"
          fontWeight="700"
          fontSize="19"
          fill={CORAL}
          textAnchor="end"
        >
          {cm}
        </text>,
      );
  }
  // giraffe feet stand exactly on the floor line (bottom edge = 0 ft)
  const gH = 1050;
  const gW = gH * (1096 / 3971);
  return (
    <>
      <Art name="giraffe" x={14} y={H - gH} w={gW} />
      <svg
        viewBox={`0 0 500 ${H}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* question */}
        <text
          className="font-display"
          fontWeight="800"
          fontSize="50"
          fill={INK}
          textAnchor="middle"
        >
          <tspan x="250" y="92">
            How tall am I?
          </tspan>
        </text>
        {/* shine dashes on both sides of the question */}
        {[
          [52, 64, 30, SUN],
          [44, 82, 0, CORAL],
          [52, 100, -30, TEAL],
          [448, 64, -30, TEAL],
          [456, 82, 0, CORAL],
          [448, 100, 30, SUN],
        ].map(([x, y, r, c], i) => (
          <rect
            key={i}
            x={(x as number) - 14}
            y={(y as number) - 4}
            width="28"
            height="8"
            rx="4"
            fill={c as string}
            transform={`rotate(${r} ${x} ${y})`}
          />
        ))}
        {/* ruler */}
        <rect
          x={barX - 2}
          y={H - 5 * FT - 20}
          width="12"
          height={5 * FT + 20}
          rx="6"
          fill={DEEP}
        />
        {cms}
        {ticks}
        <text
          x={barX - 20}
          y={H - 10}
          className="font-display"
          fontWeight="700"
          fontSize="17"
          fill={CORAL}
          textAnchor="end"
        >
          cm
        </text>
      </svg>
    </>
  );
}
