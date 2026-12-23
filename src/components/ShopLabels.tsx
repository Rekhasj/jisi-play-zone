// JiSi Store price stickers, one sticker per file at its true size. Prices are left blank
// to write with a marker, so the same sticker works for every item.
import type { ReactNode } from "react";
import { JiSiKids } from "./Kids";
import { JiSiWordmark } from "./Wordmark";

// A4 drawn at 1080 px wide: 1 mm = 1080 / 210 px.
const MM = 1080 / 210;
const mm = (n: number) => Math.round(n * MM * 10) / 10;

const INK = "var(--color-ink)";
const CUT = "1.5px dashed rgb(18 53 91 / 0.35)";

function Rupee({ size, line, color = INK }: { size: number; line: number; color?: string }) {
  return (
    <div className="flex items-end font-display leading-none" style={{ fontSize: size, color, gap: size * 0.12 }}>
      ₹<span style={{ width: line, borderBottom: `${Math.max(2, size * 0.06)}px solid currentColor`, marginBottom: size * 0.16, opacity: 0.55 }} />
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

// Mini sticker for small toys and stationery: 38.1 × 21.2 mm, laid out like the common
// ready-cut "65 labels per A4" sticker sheets (5 across, 13 down), so it can also be printed on those.
function ShopMini() {
  return (
    <div className="absolute inset-[3px] flex overflow-hidden rounded-[12px] bg-white" style={{ border: `3px solid var(--color-grape)`, outline: CUT, outlineOffset: 1 }}>
      {/* our two kids, the faces of JiSi */}
      <div className="grid shrink-0 place-items-center bg-sun-soft" style={{ width: mm(13) }}>
        <JiSiKids hd height={60} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between px-2 pb-1.5 pt-2">
        <div>
          <ShopName size={22} />
        </div>
        <Rupee size={34} line={70} />
      </div>
    </div>
  );
}

// Extra small, for tiny items. The ring sits 0.6 mm inside the cut edge, so a slightly off cut doesn't show.
// 25 mm circle: the kids, the name and the price.
function ShopDot() {
  return (
    <div className="absolute inset-0 rounded-full" style={{ outline: CUT, outlineOffset: -1 }}>
      <div className="absolute inset-[3px] flex flex-col items-center overflow-hidden rounded-full bg-white" style={{ border: "3px solid var(--color-grape)" }}>
        <div className="flex w-full justify-center bg-sun-soft pb-[2px] pt-[5px]">
          <JiSiKids hd height={33} />
        </div>
        <div className="mt-[9px]">
          <ShopName size={17} />
        </div>
        <div className="mt-[4px]">
          <Rupee size={29} line={54} />
        </div>
      </div>
    </div>
  );
}

// 25 x 15 mm rectangle: only the name and the price, so there is room to write.
function ShopTiny() {
  return (
    <div className="absolute inset-0 rounded-[12px]" style={{ outline: CUT, outlineOffset: -1 }}>
      <div className="absolute inset-[3px] flex flex-col items-center justify-between overflow-hidden rounded-[10px] bg-white pb-[4px] pt-[10px]" style={{ border: "3px solid var(--color-grape)" }}>
        <ShopName size={19} />
        <Rupee size={30} line={66} />
      </div>
    </div>
  );
}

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
  // common (any item): just the kids, JiSi Store and the price
  one("store-small-common", "JiSi Store SMALL common - 38x21mm", 38, 21, () => <ShopMini />),
  one("store-dot", "JiSi Store EXTRA SMALL round - 25mm", 25, 25, () => <ShopDot />),
  one("store-tiny", "JiSi Store EXTRA SMALL - 25x15mm", 25, 15, () => <ShopTiny />),
];
