// Price labels for the toys, stationery & gifts counter. Each design is one A4 sheet
// (print on A4 sticker paper or card and cut along the dashed lines). Prices are left blank
// to write with a marker, so the same sheets work for every item.
import type { ReactNode } from "react";
import type { BannerDef } from "./Banners";
import { GiftBox, TeddyBear } from "./ShopArt";
import { JiSiKids } from "./Kids";
import { JiSiWordmark } from "./Wordmark";

// A4 drawn at 1080 px wide: 1 mm = 1080 / 210 px.
const MM = 1080 / 210;
const mm = (n: number) => Math.round(n * MM * 10) / 10;
const A4 = { w: 1080, h: 1527 };
const A4_PAGE = `@page { size: 210mm 297mm; margin: 0 } html, body { margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`;

const INK = "var(--color-ink)";
const CUT = "1.5px dashed rgb(18 53 91 / 0.35)";

function Pencils({ className = "" }: { className?: string }) {
  const S = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const };
  const pencil = (x: number, color: string, tilt: number) => (
    <g transform={`rotate(${tilt} ${x + 8} 70)`}>
      <rect x={x} y="30" width="16" height="62" fill={color} {...S} />
      <rect x={x} y="22" width="16" height="10" rx="2" fill="#ffb3c7" {...S} />
      <path d={`M${x} 92 L${x + 8} 110 L${x + 16} 92 Z`} fill="#f3d1a8" {...S} />
      <path d={`M${x + 5.5} 103.5 L${x + 8} 110 L${x + 10.5} 103.5 Z`} fill={INK} />
    </g>
  );
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      {/* ruler behind */}
      <g transform="rotate(-18 60 70)">
        <rect x="14" y="58" width="92" height="20" rx="3" fill="var(--color-sun)" {...S} />
        {[24, 34, 44, 54, 64, 74, 84, 94].map((x, i) => (
          <path key={x} d={`M${x} 58 v${i % 2 ? 6 : 10}`} stroke={INK} strokeWidth="2" />
        ))}
      </g>
      {pencil(30, "var(--color-cherry)", -10)}
      {pencil(52, "var(--color-sky)", 0)}
      {pencil(74, "var(--color-grass)", 10)}
    </svg>
  );
}

// color: the label's fill; text: that colour's name on white; on: text colour on the fill (navy on yellow, it reads better).
type Kind = { key: string; name: string; color: string; text: string; on: string; soft: string; Art: (p: { className?: string }) => ReactNode };
const KINDS: Kind[] = [
  { key: "toys", name: "Toys", color: "var(--color-cherry)", text: "var(--color-cherry-dark)", on: "#ffffff", soft: "var(--color-pink-soft)", Art: TeddyBear },
  { key: "stationery", name: "Stationery", color: "var(--color-grape)", text: "var(--color-grape)", on: "#ffffff", soft: "var(--color-lilac)", Art: Pencils },
  { key: "gifts", name: "Gifts", color: "var(--color-sun)", text: "#b45309", on: "var(--color-ink)", soft: "var(--color-sun-soft)", Art: GiftBox },
];

function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="banner-static relative overflow-hidden bg-white font-sans text-ink" style={{ width: A4.w, height: A4.h }}>
      <style>{A4_PAGE}</style>
      {children}
    </div>
  );
}

// Grid of equal labels, centred on the page, with dashed cut lines around each one.
// rowGap: set it when rows touch with no gap (ready-cut label sheets).
function Grid({ cols, rows, w, h, gap, rowGap = gap, children }: { cols: number; rows: number; w: number; h: number; gap: number; rowGap?: number; children: (i: number) => ReactNode }) {
  return (
    <div
      className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2"
      style={{ gridTemplateColumns: `repeat(${cols}, ${mm(w)}px)`, gridAutoRows: `${mm(h)}px`, columnGap: mm(gap), rowGap: mm(rowGap) }}
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <div key={i} className="relative">
          {children(i)}
        </div>
      ))}
    </div>
  );
}

function Rupee({ size, line, color = INK }: { size: number; line: number; color?: string }) {
  return (
    <div className="flex items-end font-display leading-none" style={{ fontSize: size, color, gap: size * 0.12 }}>
      ₹<span style={{ width: line, borderBottom: `${Math.max(2, size * 0.06)}px solid currentColor`, marginBottom: size * 0.16, opacity: 0.55 }} />
    </div>
  );
}

/* ---------- small: 30 mm round stickers, 48 a sheet ---------- */

const ROUND_COLORS = ["var(--color-cherry)", "var(--color-grape)", "var(--color-sun)", "var(--color-brand-bright)"];

function RoundSticker({ color }: { color: string }) {
  const d = mm(30);
  return (
    <div className="grid place-items-center rounded-full" style={{ width: d, height: d, background: color, outline: CUT, outlineOffset: 3 }}>
      <div className="flex flex-col items-center justify-center rounded-full bg-white" style={{ width: d - 18, height: d - 18 }}>
        <div className="font-display leading-none text-grape" style={{ fontSize: 26 }}>
          <JiSiWordmark />
        </div>
        <div className="mt-1.5">
          <Rupee size={34} line={60} />
        </div>
      </div>
    </div>
  );
}

/* ---------- medium: 60 × 35 mm stickers, 21 a sheet (a row each of toys, stationery, gifts) ---------- */

function MediumSticker({ kind }: { kind: Kind }) {
  const { Art } = kind;
  return (
    <div className="flex h-full overflow-hidden rounded-[18px] bg-white" style={{ border: `5px solid ${kind.color}`, outline: CUT, outlineOffset: 4 }}>
      {/* left band: picture with the JiSi logo under it */}
      <div className="flex shrink-0 flex-col items-center justify-center gap-4 pt-1" style={{ width: mm(20), background: kind.soft }}>
        <Art className="w-[70%]" />
        <span className="font-display text-[28px] leading-none text-grape">
          <JiSiWordmark />
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between px-4 py-3">
        <span className="font-display text-[30px] leading-none" style={{ color: kind.text }}>
          {kind.name}
        </span>
        <Rupee size={64} line={120} />
      </div>
    </div>
  );
}

/* ---------- big: 60 × 125 mm hang tags with a punch hole, 6 a sheet ---------- */

function HangTag({ kind }: { kind: Kind }) {
  const { Art } = kind;
  const w = mm(60);
  const notch = 44;
  return (
    <div className="relative h-full">
      {/* dashed cut line follows the tag shape */}
      <svg className="cut-line absolute -inset-[6px]" width={w + 12} height={mm(125) + 12} aria-hidden>
        <polygon
          points={`${notch + 6},6 ${w - notch + 6},6 ${w + 6},${notch + 6} ${w + 6},${mm(125) + 6} 6,${mm(125) + 6} 6,${notch + 6}`}
          fill="none"
          stroke="rgb(18 53 91 / 0.35)"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />
      </svg>
      <div
        className="relative flex h-full flex-col items-center px-5 pb-5 text-center"
        style={{ background: kind.color, clipPath: `polygon(${notch}px 0, calc(100% - ${notch}px) 0, 100% ${notch}px, 100% 100%, 0 100%, 0 ${notch}px)` }}
      >
        {/* punch hole */}
        <div className="mt-6 h-9 w-9 rounded-full border-[5px] border-white/70 bg-white" />
        <div className="mt-4 flex w-full flex-1 flex-col items-center rounded-[22px] bg-white px-4 pb-4 pt-3">
          <div className="font-display leading-none text-grape" style={{ fontSize: 52 }}>
            <JiSiWordmark />
          </div>
          <div className="text-[15px] font-extrabold uppercase tracking-[0.2em] text-ink/70">Play Zone</div>
          <div className="mt-2 grid h-[150px] w-[150px] place-items-center rounded-full" style={{ background: kind.soft }}>
            <Art className="w-[82%]" />
          </div>
          <div className="mt-2 font-display text-[34px] leading-none" style={{ color: kind.text }}>
            {kind.name}
          </div>
          <div className="mt-3 w-full border-t-2 border-dashed border-ink/20 pt-3">
            <div className="text-left text-[17px] font-bold text-ink/60">Item</div>
            <div className="mt-6 border-b-2 border-ink/30" />
          </div>
          <div className="mt-auto flex w-full items-end justify-center">
            <Rupee size={72} line={150} />
          </div>
        </div>
        <div className="mt-3 font-display text-[20px] leading-none" style={{ color: kind.on }}>
          Play · Shop · Celebrate
        </div>
      </div>
    </div>
  );
}

/* ---------- shelf labels: 190 × 85 mm, one each for toys, stationery, gifts ---------- */

const SHELF: (Kind & { sub: string })[] = [
  { ...KINDS[0], sub: "Soft toys · games · fun toys" },
  { ...KINDS[1], name: "Stationery", sub: "Pencils · colours · books · school things" },
  { ...KINDS[2], sub: "Birthday gifts · return gifts · party things" },
];

function ShelfLabel({ kind }: { kind: (typeof SHELF)[number] }) {
  const { Art } = kind;
  return (
    <div className="flex h-full items-center gap-6 overflow-hidden rounded-[36px] px-8" style={{ background: kind.color, outline: CUT, outlineOffset: 6 }}>
      <div className="grid h-[300px] w-[300px] shrink-0 place-items-center rounded-full bg-white shadow-lg">
        <Art className="w-[78%]" />
      </div>
      <div className="min-w-0 flex-1" style={{ color: kind.on }}>
        <div className="font-display text-[96px] leading-[0.95]">{kind.name}</div>
        <div className="mt-2 text-[25px] font-bold leading-snug opacity-90">{kind.sub}</div>
        <div className="mt-5 inline-flex items-end gap-3 rounded-full bg-white px-6 py-2.5 text-ink">
          <span className="font-display text-[30px] leading-none">Starting from</span>
          <Rupee size={44} line={90} />
        </div>
      </div>
    </div>
  );
}

/* ---------- common "JiSi Store" labels: for any item, toys, stationery or gifts ---------- */

// "JiSi Store" name: the JiSi wordmark in teal with "Store" in coral.
function ShopName({ size, shop = "var(--color-cherry)", jisi = "var(--color-grape)" }: { size: number; shop?: string; jisi?: string }) {
  return (
    <div className="flex items-baseline font-display leading-none" style={{ fontSize: size, gap: size * 0.18 }}>
      <span style={{ color: jisi }}>
        <JiSiWordmark />
      </span>
      <span style={{ color: shop }}>Store</span>
    </div>
  );
}

const SHOP_LINE = "Toys · Stationery · Gifts";

// kind: a Toys / Stationery version (border in that colour, its name under JiSi Store). Without it: the all-shop line.
function ShopSticker({ kind, plain = false }: { kind?: Kind; plain?: boolean }) {
  return (
    <div className="flex h-full overflow-hidden rounded-[18px] bg-white" style={{ border: `5px solid ${kind?.color ?? "var(--color-grape)"}`, outline: CUT, outlineOffset: 4 }}>
      <div className="grid shrink-0 place-items-center bg-sun-soft" style={{ width: mm(22) }}>
        <JiSiKids hd height={100} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between px-4 pb-3 pt-4">
        <div>
          <ShopName size={34} />
          {plain ? null : kind ? (
            <div className="mt-1.5 font-display text-[24px] leading-none" style={{ color: kind.text }}>
              {kind.name}
            </div>
          ) : (
            <div className="mt-1 text-[14px] font-bold text-ink/60">{SHOP_LINE}</div>
          )}
        </div>
        <Rupee size={60} line={110} />
      </div>
    </div>
  );
}

// Mini sticker for small toys and stationery: 38.1 × 21.2 mm, laid out like the common
// ready-cut "65 labels per A4" sticker sheets (5 across, 13 down), so it can also be printed on those.
function ShopMini({ kind }: { kind?: Kind }) {
  return (
    <div className="absolute inset-[3px] flex overflow-hidden rounded-[12px] bg-white" style={{ border: `3px solid ${kind?.color ?? "var(--color-grape)"}`, outline: CUT, outlineOffset: 1 }}>
      {/* our two kids, the faces of JiSi */}
      <div className="grid shrink-0 place-items-center bg-sun-soft" style={{ width: mm(13) }}>
        <JiSiKids hd height={60} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between px-2 pb-1.5 pt-2">
        <div>
          <ShopName size={22} />
          {kind && (
            <div className="mt-0.5 font-display text-[15px] leading-none" style={{ color: kind.text }}>
              {kind.name}
            </div>
          )}
        </div>
        <Rupee size={kind ? 30 : 34} line={70} />
      </div>
    </div>
  );
}

function ShopTag() {
  const w = mm(60);
  const notch = 44;
  return (
    <div className="relative h-full">
      <svg className="cut-line absolute -inset-[6px]" width={w + 12} height={mm(125) + 12} aria-hidden>
        <polygon
          points={`${notch + 6},6 ${w - notch + 6},6 ${w + 6},${notch + 6} ${w + 6},${mm(125) + 6} 6,${mm(125) + 6} 6,${notch + 6}`}
          fill="none"
          stroke="rgb(18 53 91 / 0.35)"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />
      </svg>
      <div
        className="relative flex h-full flex-col items-center px-5 pb-5 text-center"
        style={{ background: "var(--color-grape)", clipPath: `polygon(${notch}px 0, calc(100% - ${notch}px) 0, 100% ${notch}px, 100% 100%, 0 100%, 0 ${notch}px)` }}
      >
        <div className="mt-6 h-9 w-9 rounded-full border-[5px] border-white/70 bg-white" />
        <div className="mt-4 flex w-full flex-1 flex-col items-center rounded-[22px] bg-white px-4 pb-4 pt-5">
          <ShopName size={54} />
          <div className="mt-4 grid w-full place-items-center rounded-[18px] bg-sun-soft py-3">
            <JiSiKids hd height={160} />
          </div>
          <div className="mt-3 text-[18px] font-extrabold text-ink/70">{SHOP_LINE}</div>
          <div className="mt-3 w-full border-t-2 border-dashed border-ink/20 pt-3">
            <div className="text-left text-[17px] font-bold text-ink/60">Item</div>
            <div className="mt-6 border-b-2 border-ink/30" />
          </div>
          <div className="mt-auto flex w-full items-end justify-center">
            <Rupee size={72} line={150} />
          </div>
        </div>
        <div className="mt-3 font-display text-[20px] leading-none text-sun">Play · Shop · Celebrate</div>
      </div>
    </div>
  );
}

// Counter board: two on a sheet (one for the counter front, one for the wall behind).
function ShopBoard() {
  return (
    <div className="relative flex h-full items-center gap-8 overflow-hidden rounded-[40px] bg-grape px-10" style={{ outline: CUT, outlineOffset: 6 }}>
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10" />
      <div className="relative grid h-[340px] w-[340px] shrink-0 place-items-center rounded-full bg-white shadow-xl">
        <JiSiKids hd height={270} />
      </div>
      <div className="relative min-w-0 flex-1 text-white">
        <ShopName size={128} jisi="var(--color-sun)" shop="#ffffff" />
        <div className="mt-4 font-display text-[40px] leading-tight text-sun">{SHOP_LINE}</div>
        <div className="mt-3 text-[26px] font-bold leading-snug text-white/85">Return gifts · party things · school needs</div>
        <div className="mt-6 inline-block rounded-full bg-white px-7 py-3 font-display text-[30px] leading-none text-ink">
          🛍️ Ask at the counter
        </div>
      </div>
    </div>
  );
}

export const SHOP_LABELS: BannerDef[] = [
  {
    id: "price-small",
    title: "Price stickers · small · 30 mm round (48 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={6} rows={8} w={30} h={30} gap={2}>
          {(i) => <RoundSticker color={ROUND_COLORS[(i + Math.floor(i / 6)) % ROUND_COLORS.length]} />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "price-medium",
    title: "Price stickers · medium · 60 × 35 mm (21 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={3} rows={7} w={60} h={35} gap={4}>
          {(i) => <MediumSticker kind={KINDS[i % 3]} />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "price-tag-big",
    title: "Hang tags · big · 60 × 125 mm (6 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={3} rows={2} w={60} h={125} gap={6}>
          {(i) => <HangTag kind={KINDS[i % 3]} />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "shelf-labels",
    title: "Shelf labels · toys, stationery, gifts · 190 × 85 mm (3 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={1} rows={3} w={190} h={85} gap={6}>
          {(i) => <ShelfLabel kind={SHELF[i]} />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "shop-price-medium",
    title: "JiSi Store · common price stickers · 60 × 35 mm (21 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={3} rows={7} w={60} h={35} gap={4}>
          {() => <ShopSticker />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "shop-price-mini",
    title: "JiSi Store · mini price stickers · 38 × 21 mm (65 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={5} rows={13} w={38.1} h={21.2} gap={2.5} rowGap={0}>
          {() => <ShopMini />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "shop-tag-big",
    title: "JiSi Store · common hang tags · 60 × 125 mm (6 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={3} rows={2} w={60} h={125} gap={6}>
          {() => <ShopTag />}
        </Grid>
      </Sheet>
    ),
  },
  {
    id: "shop-board",
    title: "JiSi Store · counter board · 190 × 130 mm (2 on A4)",
    size: "a4",
    render: () => (
      <Sheet>
        <Grid cols={1} rows={2} w={190} h={130} gap={8}>
          {() => <ShopBoard />}
        </Grid>
      </Sheet>
    ),
  },
];

/* ---------- one label per file, at its true size (for the printer to print and cut one piece) ---------- */

export type SingleLabel = { id: string; file: string; w: number; h: number; render: () => ReactNode };

// No dashed cut lines here: the page edge is the cut line.
function Single({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const page = `@page { size: ${w}mm ${h}mm; margin: 0 } html, body { margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`;
  return (
    <div className="single-label banner-static relative overflow-hidden bg-white font-sans text-ink" style={{ width: mm(w), height: mm(h) }}>
      <style>{`${page} .single-label * { outline: none !important } .single-label .cut-line { display: none }`}</style>
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}

const one = (id: string, file: string, w: number, h: number, node: () => ReactNode): SingleLabel => ({
  id,
  file,
  w,
  h,
  render: () => <Single w={w} h={h}>{node()}</Single>,
});

export const SINGLE_LABELS: SingleLabel[] = [
  one("small-round", "Price Sticker SMALL round - 30x30mm", 30, 30, () => <RoundSticker color="var(--color-grape)" />),
  ...KINDS.map((k) => one(`medium-${k.key}`, `Price Sticker MEDIUM ${k.name} - 60x35mm`, 60, 35, () => <MediumSticker kind={k} />)),
  ...KINDS.map((k) => one(`tag-${k.key}`, `Hang Tag BIG ${k.name} - 60x125mm`, 60, 125, () => <HangTag kind={k} />)),
  ...SHELF.map((k) => one(`shelf-${k.key}`, `Shelf Label ${k.name} - 190x85mm`, 190, 85, () => <ShelfLabel kind={k} />)),
  one("store-sticker", "JiSi Store Price Sticker - 60x35mm", 60, 35, () => <ShopSticker />),
  one("store-mini", "JiSi Store MINI Price Sticker - 38x21mm", 38, 21, () => <ShopMini />),
  // common (any item): just the kids, JiSi Store and the price
  one("store-small-common", "JiSi Store SMALL common - 38x21mm", 38, 21, () => <ShopMini />),
  one("store-big-common", "JiSi Store BIG common - 60x35mm", 60, 35, () => <ShopSticker plain />),
  ...KINDS.slice(0, 2).flatMap((k) => [
    one(`store-mini-${k.key}`, `JiSi Store SMALL ${k.name} - 38x21mm`, 38, 21, () => <ShopMini kind={k} />),
    one(`store-medium-${k.key}`, `JiSi Store MEDIUM ${k.name} - 60x35mm`, 60, 35, () => <ShopSticker kind={k} />),
  ]),
  one("store-tag", "JiSi Store Hang Tag - 60x125mm", 60, 125, () => <ShopTag />),
  one("store-board", "JiSi Store Counter Board - 190x130mm", 190, 130, () => <ShopBoard />),
];
