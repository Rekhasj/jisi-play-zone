// Two flex banners that go with the teal wall banner: parties (15 x 4 ft) and the shop (6 x 4 ft).
// Website colours: teal with white text, yellow for highlights, coral only in small touches.
// Few words and big letters, so they can be read from the road. No prices or dates, so they stay correct for years.
import type { ReactNode } from "react";
import { PartyScene } from "./Scenes";
import { GiftBox, PartyKit, ReturnGifts, TeddyBear } from "./ShopArt";
import { Star, WhatsAppIcon } from "./ui";

const INK = "var(--color-ink)";
const S = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const };

type Contact = { phone: string; web: string; insta: string; instaIcon: ReactNode };

function Flags({ count, colors, w = 60 }: { count: number; colors: string[]; w?: number }) {
  return (
    <div className="absolute inset-x-0 top-0 flex justify-between">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="shrink-0 [clip-path:polygon(0_0,100%_0,50%_100%)]" style={{ width: w, height: w * 1.2, background: colors[i % colors.length] }} />
      ))}
    </div>
  );
}

function Globe({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="var(--color-sun)" strokeWidth="2" className="shrink-0" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4.4" ry="10" />
      <path d="M2.8 8.500 H21.200 M2.8 15.500 H21.200" />
    </svg>
  );
}

function Footer({ h, k, contact, label, place }: { h: number; k: number; contact: Contact; label: string; place: [string, string] }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink text-white" style={{ height: h, paddingLeft: 60 * k, paddingRight: 60 * k }}>
      <div className="flex items-center" style={{ gap: 22 * k }}>
        <span className="grid place-items-center rounded-full bg-[#25d366]" style={{ width: 96 * k, height: 96 * k }}>
          <WhatsAppIcon className="h-[62%] w-[62%]" />
        </span>
        <div>
          <div className="font-semibold leading-none text-white/80" style={{ fontSize: 30 * k }}>{label}</div>
          <div className="font-display leading-none text-sun" style={{ fontSize: 72 * k, marginTop: 6 * k }}>{contact.phone}</div>
        </div>
      </div>
      <div className="font-display leading-none" style={{ fontSize: 44 * k }}>
        <div className="flex items-center" style={{ gap: 14 * k }}>
          <Globe size={46 * k} />
          {contact.web}
        </div>
        <div className="flex items-center" style={{ gap: 14 * k, marginTop: 12 * k }}>
          {contact.instaIcon}
          {contact.insta}
        </div>
      </div>
      <div className="text-right">
        <div className="font-display leading-none text-sun" style={{ fontSize: 48 * k }}>{place[0]}</div>
        <div className="font-semibold leading-none text-white/90" style={{ fontSize: 34 * k, marginTop: 10 * k }}>{place[1]}</div>
      </div>
    </div>
  );
}

const OCCASIONS = [
  ["🎂", "Birthdays"],
  ["🍼", "Baby showers"],
  ["👶", "Naming ceremonies"],
  ["💍", "Anniversaries"],
  ["👨‍👩‍👧‍👦", "Family functions"],
  ["🎉", "& many more"],
];

export function PartyWall({ logo, contact }: { logo: ReactNode; contact: Contact }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-grape to-brand-bright">
      <div className="absolute inset-0 bg-confetti opacity-40" />
      <Flags count={42} colors={["#ffd166", "#ffffff", "#ff7a59", "#2dd4bf"]} w={62} />

      {/* logo on a white card */}
      <div className="absolute left-[60px] top-[118px] flex h-[486px] w-[740px] flex-col items-center justify-center rounded-[70px] bg-white shadow-[0_18px_40px_rgb(18_53_91/0.25)]">
        {logo}
        <div className="mt-[34px] rounded-full bg-sun px-[44px] pb-[12px] pt-[18px] font-display text-[54px] leading-none text-ink">Party hall &amp; decoration</div>
      </div>

      <div className="absolute left-[850px] top-[108px] w-[1310px] text-center">
        <h1 className="whitespace-nowrap font-display text-[158px] leading-none text-white [text-shadow:0_6px_0_rgb(18_53_91/0.35)]">
          Celebrate <span className="text-sun">with us!</span>
        </h1>
        <div className="mt-[14px] grid grid-cols-2 gap-x-[26px] gap-y-[20px]">
          {OCCASIONS.map(([icon, name]) => (
            <div key={name} className="flex h-[98px] items-center gap-[22px] rounded-full bg-white pl-[34px] font-display text-[53px] leading-none text-ink shadow-[0_8px_18px_rgb(18_53_91/0.2)]">
              <span className="text-[52px]">{icon}</span>
              <span className="whitespace-nowrap pt-[8px]">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* cake table */}
      <div className="absolute right-[60px] top-[118px] h-[486px] w-[720px] overflow-hidden rounded-[70px] bg-sun-soft shadow-[0_18px_40px_rgb(18_53_91/0.25)]">
        <PartyScene className="absolute left-1/2 top-[-12px] h-[500px] w-[688px] -translate-x-1/2" accent="var(--color-grape)" transparent />
      </div>

      <Footer h={158} k={1.15} contact={contact} label="Book your party: call or WhatsApp" place={["First Floor, Sri Krishna Traders Building", "Nethaji Road, beside Bheema Restaurant, Kuppam"]} />
    </div>
  );
}

function PencilCup({ className = "" }: { className?: string }) {
  const pencil = (x: number, top: number, tilt: number, color: string) => (
    <g transform={`rotate(${tilt} ${x + 7} 70)`}>
      <rect x={x} y={top + 16} width="14" height="60" fill={color} {...S} />
      <path d={`M${x} ${top + 16} L${x + 7} ${top} L${x + 14} ${top + 16} Z`} fill="#f3d1a8" {...S} />
      <path d={`M${x + 4.6} ${top + 5.5} L${x + 7} ${top} L${x + 9.4} ${top + 5.5} Z`} fill={INK} />
    </g>
  );
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      {pencil(34, 16, -14, "var(--color-cherry)")}
      {pencil(72, 16, 14, "var(--color-grass)")}
      {pencil(53, 6, 0, "var(--color-sun)")}
      <path d="M26 60 H94 L88 110 H32 Z" fill="var(--color-sky)" {...S} />
      <path d="M28 74 H92 L90.6 86 H29.4 Z" fill="#fff" {...S} />
    </svg>
  );
}

function Popcorn({ className = "" }: { className?: string }) {
  const puffs = [[36, 40, 12], [54, 28, 13], [74, 30, 13], [88, 42, 11], [46, 46, 12], [64, 42, 13], [80, 50, 11]];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      {puffs.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff3c4" {...S} />)}
      <path d="M24 54 H98 L88 112 H34 Z" fill="#fff" {...S} />
      <path d="M36.500 54 H49 L51.500 112 H43 Z M73 54 H85.500 L79 112 H70.500 Z M57 54 H65 L63.500 112 H58.500 Z" fill="var(--color-cherry)" />
      <path d="M24 54 H98 L88 112 H34 Z" fill="none" {...S} />
    </svg>
  );
}

const GOODS = [
  { name: "Toys", Art: TeddyBear, bg: "bg-sky-soft" },
  { name: "Stationery", Art: PencilCup, bg: "bg-pink-soft" },
  { name: "Gifts", Art: GiftBox, bg: "bg-sun-soft" },
  { name: "Return gifts", Art: ReturnGifts, bg: "bg-pink-soft" },
  { name: "Party items", Art: PartyKit, bg: "bg-sun-soft" },
  { name: "Snacks", Art: Popcorn, bg: "bg-sky-soft" },
];

export function ShopWall({ logo, contact }: { logo: ReactNode; contact: Contact }) {
  return (
    <div className="absolute inset-0 bg-lilac">
      <div className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-grape to-brand-bright">
        <div className="absolute inset-0 bg-confetti opacity-40" />
      </div>
      <Flags count={26} colors={["#ffd166", "#ffffff", "#ff7a59", "#2dd4bf"]} w={62} />
      <Star className="absolute right-[44px] top-[112px] w-[70px]" color="var(--color-sun)" />

      <div className="absolute left-[60px] top-[100px]">{logo}</div>
      <div className="absolute left-[760px] top-[122px] w-[940px]">
        <h1 className="whitespace-nowrap font-display text-[128px] leading-[0.95] text-white">
          Toys, gifts
          <br />
          <span className="text-sun">&amp; lots more!</span>
        </h1>
      </div>

      <div className="absolute inset-x-[60px] top-[404px] grid grid-cols-3 gap-[28px]">
        {GOODS.map(({ name, Art, bg }) => (
          <div key={name} className="flex h-[292px] flex-col items-center overflow-hidden rounded-[44px] bg-white shadow-[0_10px_24px_rgb(18_53_91/0.2)]">
            <div className={`grid w-full flex-1 place-items-center ${bg}`}>
              <Art className="h-[186px] w-[186px]" />
            </div>
            <div className="flex h-[88px] items-center pt-[8px] font-display text-[64px] leading-none text-ink">{name}</div>
          </div>
        ))}
      </div>

      <Footer h={156} k={0.88} contact={contact} label="Call or WhatsApp" place={["Inside JiSi Play Zone, First Floor", "Beside Bheema Restaurant, Kuppam"]} />
    </div>
  );
}
