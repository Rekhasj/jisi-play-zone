// Social media banners (Instagram posts & WhatsApp / Instagram stories) built from the website cartoons.
// Every banner is drawn at its real pixel size (1080 wide) so it can be saved as an image.
import type { ReactNode } from "react";
import { BIRTHDAY_ADDONS, BIRTHDAY_OPTIONS, BUSINESS, MEMBERSHIPS, PRICING } from "@/data/site";
import { PartyCake, Rocket, SlideScene, SunFace, TrampolineScene, Trophy } from "./Illustrations";
import { BallPitScene, ClimbScene, HeroScene, PartyScene, SandpitScene } from "./Scenes";
import { JiSiKids } from "./Kids";
import { JiSiWordmark, KidsWordmark } from "./Wordmark";
import { Bike, Car, Cloud, Mascot, Star, WhatsAppIcon } from "./ui";

// Local copy: the one in ui.tsx is a client-module function and can't be called while rendering on the server.
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const BASIC = { ...BIRTHDAY_OPTIONS[0], price: BIRTHDAY_OPTIONS[0].price ?? 1999 };
const [WEEKDAY, WEEKEND] = PRICING.tickets;
const RIDES = PRICING.rides;
const MEMBER_ART = { rocket: Rocket, trophy: Trophy, sun: SunFace } as const;
const BUNTING = ["bg-sun", "bg-cherry", "bg-sky", "bg-grass", "bg-tangerine"];
const ATTRACTIONS = ["Ball pool", "Giant slides", "Trampoline", "Sandpit", "Soft climbing", "Car & bike rides"];

// CSS pixel size of each format. Print banners are saved at 3-4x this for sharp printing.
export const SIZES = {
  post: { w: 1080, h: 1080, label: "Instagram post · 1080 × 1080" },
  story: { w: 1080, h: 1920, label: "WhatsApp status / story · 1080 × 1920" },
  flex: { w: 1800, h: 900, label: "Print flex banner · 6 × 3 ft" },
  poster: { w: 1200, h: 1800, label: "Print poster · 2 × 3 ft" },
  signFront: { w: 2520, h: 420, label: "Shop sign · front parapet · 42 × 7 ft" },
  signBalcony: { w: 1800, h: 600, label: "Shop sign · corner balcony · 12 × 4 ft" },
  signBlade: { w: 600, h: 1600, label: "Shop sign · blade, double-sided · 3 × 8 ft" },
  signCloud: { w: 1800, h: 640, label: "Shop sign · cloud cut-out, LED letters · 12 × 4.3 ft" },
  a5: { w: 1080, h: 1527, label: "Pamphlet · A5 (148 × 210 mm)" },
  a4: { w: 1080, h: 1527, label: "Flyer · A4 (210 × 297 mm)" },
} as const;
type Size = keyof typeof SIZES;

export type BannerDef = { id: string; title: string; size: Size; render: () => ReactNode };

/* ---------- shared pieces ---------- */

function Frame({ size, still = false, className = "", children }: { size: Size; still?: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={`${still ? "banner-static " : ""}relative overflow-hidden font-sans text-ink ${className}`}
      style={{ width: SIZES[size].w, height: SIZES[size].h }}
    >
      {children}
    </div>
  );
}

function Bunting({ top = 0, count = 18 }: { top?: number; count?: number }) {
  return (
    <div className="absolute inset-x-0 flex justify-center gap-2" style={{ top }}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`shrink-0 [clip-path:polygon(0_0,100%_0,50%_100%)] ${BUNTING[i % 5]}`}
          style={{ width: 46, height: 58, transform: `translateY(${Math.round(Math.sin(i / 1.6) * 8)}px)` }}
        />
      ))}
    </div>
  );
}

function Brand({ light = false, scale = 1 }: { light?: boolean; scale?: number }) {
  return (
    <div className="flex items-center" style={{ gap: 14 * scale }}>
      <div style={{ width: 118 * scale }}>
        <JiSiKids className="h-auto w-full" />
      </div>
      <div className="leading-none">
        <div className={`font-display ${light ? "text-sun" : "text-grape"}`} style={{ fontSize: 76 * scale, lineHeight: 0.85, paddingTop: 22 * scale }}>
          <JiSiWordmark />
        </div>
        <div
          className={`font-bold uppercase ${light ? "text-white" : "text-ink/75"}`}
          style={{ fontSize: 22 * scale, letterSpacing: "0.2em" }}
        >
          Play Zone
        </div>
      </div>
    </div>
  );
}

function ContactBar({ text = "Book on WhatsApp" }: { text?: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink px-14 text-white" style={{ height: 120 }}>
      <div className="flex items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[#25d366]">
          <WhatsAppIcon className="h-10 w-10" />
        </span>
        <div className="leading-tight">
          <div className="text-[22px] font-semibold text-white/70">{text}</div>
          <div className="font-display text-[40px] leading-none">{BUSINESS.phoneDisplay}</div>
        </div>
      </div>
      <div className="text-right leading-tight">
        <div className="text-[22px] font-semibold text-white/70">Indoor soft play</div>
        <div className="font-display text-[36px] leading-none text-sun">📍 {BUSINESS.city}</div>
      </div>
    </div>
  );
}

function Tick({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <li className={`flex items-center gap-4 text-[34px] font-semibold ${light ? "text-white" : "text-ink"}`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-grass text-[24px] text-white">✓</span>
      {children}
    </li>
  );
}

/* ---------- banner content blocks (reused by posts and stories) ---------- */

function TicketCards({ compact = false }: { compact?: boolean }) {
  const card = (t: typeof WEEKDAY, Art: typeof SlideScene, bg: string) => (
    <div className={`sticker flex flex-1 flex-col items-center rounded-[48px] ${bg} px-6 ${compact ? "pb-5 pt-3" : "pb-8 pt-6"} text-center`}>
      <Art className={compact ? "w-[62%]" : "w-full"} />
      <div className="mt-1 text-[34px] font-bold uppercase tracking-wide text-ink/70">{t.days}</div>
      <div className="font-display leading-none text-grape" style={{ fontSize: compact ? 104 : 128 }}>
        {inr(t.price)}
      </div>
      <div className="text-[28px] font-semibold text-ink/70">per child · {PRICING.session}</div>
    </div>
  );
  return (
    <div className="flex gap-8">
      {card(WEEKDAY, SlideScene, "bg-white")}
      {card(WEEKEND, TrampolineScene, "bg-sun-soft")}
    </div>
  );
}

function RidesStrip() {
  return (
    <div className="sticker flex items-center gap-6 rounded-[40px] bg-white px-8 py-5">
      <Car className="w-36 shrink-0" />
      <Bike className="w-24 shrink-0" />
      <div className="flex-1 leading-tight">
        <div className="font-display text-[44px] leading-none text-ink">Fun rides</div>
        <div className="text-[26px] font-semibold text-ink/70">{RIDES.types} · mix &amp; match</div>
      </div>
      <div className="text-right leading-none">
        <div className="font-display text-[80px] text-cherry-dark">{inr(RIDES.price)}</div>
        <div className="text-[24px] font-bold text-ink/70">for {RIDES.rounds} rounds</div>
      </div>
    </div>
  );
}

function MemberCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex gap-6">
      {MEMBERSHIPS.map((m) => {
        const Art = MEMBER_ART[m.art];
        return (
          <div
            key={m.name}
            className={`sticker relative flex flex-1 flex-col items-center rounded-[44px] bg-white px-5 pb-7 pt-5 text-center ${
              m.popular ? "ring-[10px] ring-sun" : ""
            }`}
          >
            {m.popular && (
              <span className="absolute -top-7 rotate-[-4deg] rounded-full bg-cherry px-5 py-1.5 text-[24px] font-extrabold uppercase text-white shadow-md">
                ⭐ Best value
              </span>
            )}
            <Art className={compact ? "w-24" : "w-36"} />
            <div className="font-display text-[42px] leading-none text-ink">{m.name}</div>
            <div className={`mt-3 font-display leading-none text-grape ${compact ? "text-[66px]" : "text-[78px]"}`}>{inr(m.price)}</div>
            <div className="mt-3 rounded-full bg-lilac px-4 py-1.5 text-[26px] font-bold text-ink">
              {m.hours ? `${m.hours} hours` : "1 hour every day"}
            </div>
            <div className="mt-2 text-[24px] font-semibold text-ink/65">
              {m.hours ? `Valid ${m.validity}` : `${m.validity} · one child`}
            </div>
            {!m.hours && (
              <div className="mt-2 rounded-full bg-sun px-4 py-1 text-[24px] font-extrabold text-ink">
                Only {inr(Math.round(m.price / 30))} / day
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function BirthdayList({ light = false }: { light?: boolean }) {
  return (
    <ul className="space-y-4">
      {BASIC.included.map((it) => (
        <Tick key={it} light={light}>
          {it}
        </Tick>
      ))}
    </ul>
  );
}

const ADDON_TEXT = BIRTHDAY_ADDONS.map((a) => `${a.icon} ${a.name}`).join("  ·  ");

/* ---------- print banners for schools & markets ----------
   Modern poster style: one coral accent, starburst price stickers, attraction icons from the website.
   Cartoons are frozen (Frame `still`) so nothing moves between preview and print. */

const CORAL = "var(--color-cherry)";

// Starburst sticker with text inside.
function Burst({ size, color, rotate = 0, spikes = 20, children }: { size: number; color: string; rotate?: number; spikes?: number; children: ReactNode }) {
  const pts = Array.from({ length: spikes * 2 }, (_, i) => {
    const r = i % 2 ? 43 : 50;
    const a = (Math.PI * i) / spikes;
    return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <div className="relative shrink-0" style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-[0_10px_14px_rgb(18_53_91/0.35)]">
        <polygon points={pts} fill={color} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="flex flex-col items-center text-center leading-none" style={{ maxWidth: size * 0.7 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function SunRays() {
  return (
    <div
      className="absolute inset-0 opacity-60"
      style={{ background: "repeating-conic-gradient(from 0deg at 30% 30%, rgb(255 255 255 / 0.09) 0deg 7deg, transparent 7deg 14deg)" }}
    />
  );
}

// hideName: shows "Kids Play Zone" instead of the JiSi name (until the name reveal).
function KidsLogo({ kidsW, jisi, hideName = false }: { kidsW: number; jisi: number; hideName?: boolean }) {
  return (
    <div className="flex items-end gap-3">
      <div style={{ width: kidsW }}>
        <JiSiKids className="h-auto w-full" />
      </div>
      <div className="pb-2 leading-none">
        <div className="font-display text-sun [text-shadow:0_6px_0_rgb(18_53_91/0.35)]" style={{ fontSize: jisi, lineHeight: 0.8 }}>
          {hideName ? <KidsWordmark /> : <JiSiWordmark />}
        </div>
        <div className="mt-2 font-extrabold uppercase text-white" style={{ fontSize: jisi * 0.27, letterSpacing: "0.2em" }}>
          Play Zone
        </div>
      </div>
    </div>
  );
}

// Round icons of the attractions (cartoons from the website).
const ICONS = [
  { label: "Ball pool", Art: BallPitScene },
  { label: "Slides", Art: SlideScene },
  { label: "Trampoline", Art: TrampolineScene },
  { label: "Sandpit", Art: SandpitScene },
  { label: "Soft climbing", Art: ClimbScene },
];

function Attractions({ size, gap, labelSize }: { size: number; gap: number; labelSize: number }) {
  return (
    <div className="flex" style={{ gap }}>
      {ICONS.map(({ label, Art }) => (
        <div key={label} className="flex flex-col items-center">
          <div className="grid place-items-center overflow-hidden rounded-full border-[6px] border-white bg-white shadow-xl" style={{ width: size, height: size }}>
            <Art className="w-[125%] max-w-none" />
          </div>
          <div className="mt-2 font-display leading-none text-white" style={{ fontSize: labelSize }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function PriceBurst({ t, color, size, rotate }: { t: typeof WEEKDAY; color: string; size: number; rotate: number }) {
  const k = size / 320;
  return (
    <Burst size={size} color={color} rotate={rotate}>
      <div className="font-bold uppercase text-ink" style={{ fontSize: 30 * k }}>
        {t.days}
      </div>
      <div className="font-display text-ink" style={{ fontSize: 112 * k, lineHeight: 0.95 }}>
        {inr(t.price)}
      </div>
      <div className="font-bold text-ink/80" style={{ fontSize: 24 * k }}>
        per child / hour
      </div>
    </Burst>
  );
}

function BirthdayBurst({ size, rotate }: { size: number; rotate: number }) {
  const k = size / 380;
  return (
    <Burst size={size} color={CORAL} rotate={rotate} spikes={24}>
      <div className="font-display text-white" style={{ fontSize: 38 * k }}>
        🎂 Birthday
        <br />
        party just
      </div>
      <div className="my-1 font-display text-sun [text-shadow:0_5px_0_rgb(18_53_91/0.35)]" style={{ fontSize: (BASIC.price >= 1000 ? 98 : 124) * k, lineHeight: 0.95 }}>
        {inr(BASIC.price)}
      </div>
      <div className="font-bold text-white" style={{ fontSize: 23 * k }}>
        2 hrs + basic decoration
        <br />
        up to 20 guests
      </div>
    </Burst>
  );
}

// Rides / membership lines with a cartoon on the left.
function Feature({ art, title, sub, size = 1 }: { art: ReactNode; title: ReactNode; sub: string; size?: number }) {
  return (
    <div className="flex items-center rounded-full bg-white shadow-xl" style={{ gap: 14 * size, padding: `${10 * size}px ${28 * size}px ${10 * size}px ${14 * size}px` }}>
      <div className="grid shrink-0 place-items-center rounded-full bg-lilac" style={{ width: 84 * size, height: 84 * size }}>
        {art}
      </div>
      <div className="leading-tight">
        <div className="whitespace-nowrap font-display text-ink" style={{ fontSize: 36 * size }}>
          {title}
        </div>
        <div className="whitespace-nowrap font-semibold text-ink/65" style={{ fontSize: 22 * size }}>
          {sub}
        </div>
      </div>
    </div>
  );
}

const RidesFeature = ({ size }: { size?: number }) => (
  <Feature
    size={size}
    art={<Car className="w-[80%]" color={CORAL} />}
    title={
      <>
        Rides · {RIDES.rounds} rounds <span className="text-[color:var(--color-cherry)]">{inr(RIDES.price)}</span>
      </>
    }
    sub="Car, bike or scooty"
  />
);
const MemberFeature = ({ size }: { size?: number }) => (
  <Feature size={size} art={<Trophy className="w-[78%]" />} title="Membership available" sub={`Fun Pass · Super Pass · Daily Play Pass`} />
);

function QrMini({ size, light = false }: { size: number; light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-2xl bg-white p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/qr-location.svg" alt="QR code for our location" style={{ width: size, height: size }} />
      </div>
      <div className={`font-display leading-tight ${light ? "text-white" : "text-ink"}`} style={{ fontSize: size * 0.2 }}>
        📍 Scan for
        <br />
        location
      </div>
    </div>
  );
}

function Footer({ h, qr, phone }: { h: number; qr: number; phone: number }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink px-12 text-white" style={{ height: h }}>
      <div>
        <div className="flex items-center gap-3">
          <span className="grid shrink-0 place-items-center rounded-full bg-[#25d366]" style={{ width: phone * 1.25, height: phone * 1.25 }}>
            <WhatsAppIcon className="h-3/5 w-3/5" />
          </span>
          <span className="font-display leading-none" style={{ fontSize: phone }}>
            {BUSINESS.phoneDisplay}
          </span>
        </div>
        <div className="mt-2 font-semibold text-white/75" style={{ fontSize: phone * 0.55 }}>
          📍 {BUSINESS.city} · Open all 7 days · 🧦 Socks compulsory for kids
        </div>
      </div>
      <QrMini size={qr} light />
    </div>
  );
}

const PRINT_BG = "bg-gradient-to-b from-[#0f766e] via-[#11998e] to-[#14b8a6]";

const PRINT_BANNERS: BannerDef[] = [
  {
    id: "print-flex",
    title: "Combined · print flex banner",
    size: "flex",
    render: () => (
      <Frame size="flex" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={32} />

        {/* left: brand, attractions, prices */}
        <div className="absolute left-12 top-[78px]">
          <div className="flex items-end gap-12">
            <KidsLogo kidsW={210} jisi={140} />
            <div className="pb-4 font-display text-[72px] leading-[0.95] text-white">
              Indoor Soft Play
              <br />
              for Kids
            </div>
          </div>
          <div className="mt-7">
            <Attractions size={150} gap={34} labelSize={28} />
          </div>
          <div className="mt-6 flex items-center gap-8">
            <PriceBurst t={WEEKDAY} color="var(--color-sun)" size={230} rotate={-6} />
            <PriceBurst t={WEEKEND} color="#ffffff" size={230} rotate={5} />
            <div className="flex flex-col gap-4">
              <RidesFeature size={0.9} />
              <MemberFeature size={0.9} />
            </div>
          </div>
        </div>

        {/* right: birthday */}
        <div className="absolute right-12 top-[80px] flex w-[560px] flex-col items-center">
          <BirthdayBurst size={400} rotate={-4} />
          <div className="-mt-6 w-[420px]">
            <PartyScene className="h-auto w-full" accent={CORAL} transparent />
          </div>
        </div>

        <Footer h={130} qr={104} phone={44} />
      </Frame>
    ),
  },
  {
    id: "print-poster",
    title: "Combined · print poster",
    size: "poster",
    render: () => (
      <Frame size="poster" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={22} />
        <Cloud className="absolute left-6 top-[150px] w-32 opacity-90" color="#ffffff" />
        <Cloud className="absolute right-6 top-[200px] w-28 opacity-80" color="#ffffff" />

        <div className="absolute inset-x-0 top-[84px] flex flex-col items-center text-center">
          <KidsLogo kidsW={240} jisi={150} />
          <div className="mt-4 font-display text-[80px] leading-none text-white">Indoor Soft Play for Kids</div>
          <div className="mt-8">
            <Attractions size={170} gap={28} labelSize={28} />
          </div>
        </div>

        <div className="absolute inset-x-0 top-[690px] flex justify-center gap-10">
          <PriceBurst t={WEEKDAY} color="var(--color-sun)" size={330} rotate={-6} />
          <PriceBurst t={WEEKEND} color="#ffffff" size={330} rotate={5} />
        </div>

        <div className="absolute inset-x-10 top-[1040px] flex items-center justify-between">
          <BirthdayBurst size={400} rotate={-4} />
          <div className="w-[560px]">
            <PartyScene className="h-auto w-full" accent={CORAL} transparent />
          </div>
        </div>

        <div className="absolute inset-x-0 top-[1460px] flex justify-center gap-5">
          <RidesFeature size={0.78} />
          <MemberFeature size={0.78} />
        </div>
        <Footer h={190} qr={130} phone={48} />
      </Frame>
    ),
  },
];

/* ---------- shop signs for the building (first-floor play zone) ---------- */

// Coral "First floor" pill: the play zone is upstairs, so every sign says so.
function FirstFloor({ size }: { size: number }) {
  return (
    <div
      className="inline-flex items-center rounded-full bg-cherry font-display text-white shadow-xl"
      style={{ fontSize: size, padding: `${size * 0.18}px ${size * 0.6}px`, gap: size * 0.3, lineHeight: 1 }}
    >
      First Floor <span style={{ fontSize: size * 1.05 }}>↑</span>
    </div>
  );
}

function SignPhone({ size }: { size: number }) {
  return (
    <div className="flex items-center rounded-full bg-ink text-white shadow-xl" style={{ gap: size * 0.35, padding: `${size * 0.22}px ${size * 0.7}px ${size * 0.22}px ${size * 0.25}px` }}>
      <span className="grid shrink-0 place-items-center rounded-full bg-[#25d366]" style={{ width: size * 1.35, height: size * 1.35 }}>
        <WhatsAppIcon className="h-3/5 w-3/5" />
      </span>
      <span className="font-display leading-none" style={{ fontSize: size }}>
        {BUSINESS.phoneDisplay.replace("+91 ", "")}
      </span>
    </div>
  );
}

// Checkered strip, like the floor in the website's hero.
function Checker({ h }: { h: number }) {
  return (
    <div
      className="absolute inset-x-0 bottom-0"
      style={{ height: h, background: `repeating-conic-gradient(#ffffff 0 25%, #ccfbf1 0 50%) 0 0 / ${h}px ${h}px` }}
    />
  );
}

const SIGN_BANNERS: BannerDef[] = [
  {
    id: "sign-front",
    title: "Shop sign · front parapet",
    size: "signFront",
    render: () => (
      <Frame size="signFront" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={44} />
        <Checker h={30} />
        <Mascot className="absolute left-[790px] top-[80px] w-[118px] rotate-6" />
        <Star className="absolute left-[1760px] top-[300px] w-12" />
        <Star className="absolute left-[700px] top-[300px] w-10" color="#ffffff" />
        <div className="absolute left-14 top-[66px]">
          <KidsLogo kidsW={250} jisi={190} />
        </div>
        <div className="absolute left-[960px] top-[92px] font-display text-[92px] leading-[0.95] text-white [text-shadow:0_5px_0_rgb(18_53_91/0.3)]">
          Indoor Soft Play
          <br />& Birthday Parties
        </div>
        <div className="absolute right-14 top-[86px] flex flex-col items-end gap-5">
          <FirstFloor size={62} />
          <SignPhone size={56} />
        </div>
      </Frame>
    ),
  },
  {
    id: "sign-balcony",
    title: "Shop sign · corner balcony",
    size: "signBalcony",
    render: () => (
      <Frame size="signBalcony" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={32} />
        <Checker h={34} />
        <Mascot className="absolute right-[560px] top-[96px] w-[110px] rotate-6" />
        <div className="absolute left-12 top-[96px]">
          <KidsLogo kidsW={260} jisi={200} />
        </div>
        <div className="absolute left-12 top-[430px] font-display text-[62px] leading-none text-white [text-shadow:0_4px_0_rgb(18_53_91/0.3)]">
          Indoor Soft Play · Birthday Parties
        </div>
        <div className="absolute right-12 top-[110px] flex flex-col items-end gap-6">
          <FirstFloor size={64} />
          <SignPhone size={58} />
        </div>
      </Frame>
    ),
  },
  {
    id: "sign-blade",
    title: "Shop sign · blade (double-sided)",
    size: "signBlade",
    render: () => (
      <Frame size="signBlade" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={11} />
        <Checker h={34} />
        <div className="absolute inset-x-0 top-[110px] flex flex-col items-center text-center">
          <div style={{ width: 380 }}>
            <JiSiKids className="h-auto w-full" />
          </div>
          <div className="mt-4 font-display text-sun [text-shadow:0_6px_0_rgb(18_53_91/0.35)]" style={{ fontSize: 230, lineHeight: 0.8 }}>
            <JiSiWordmark />
          </div>
          <div className="mt-6 font-extrabold uppercase text-white" style={{ fontSize: 62, letterSpacing: "0.16em" }}>
            Play Zone
          </div>
          <div className="mt-10 font-display text-[50px] leading-[1.05] text-white">
            Soft Play
            <br />
            Birthdays
          </div>
          <div className="mt-12">
            <FirstFloor size={52} />
          </div>
          <div className="mt-8">
            <SignPhone size={44} />
          </div>
          <Mascot className="mt-12 w-[130px]" />
        </div>
      </Frame>
    ),
  },
];

/* ---------- shop signs v2: cloud cut-out, white icon board, round-logo blade ---------- */

// Puffy cloud outline. The teal copy is drawn bigger underneath so the white cloud gets a clean border.
const CLOUD_BUMPS: [number, number, number][] = [
  [260, 330, 230], [520, 210, 230], [830, 170, 240], [1140, 190, 240], [1420, 270, 220], [1560, 400, 200],
  [1300, 470, 180], [900, 480, 190], [500, 470, 180], [240, 440, 190],
];
function CloudShape({ w, h }: { w: number; h: number }) {
  const shapes = (grow: number, fill: string) => (
    <g fill={fill}>
      {CLOUD_BUMPS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r + grow} />
      ))}
      <rect x={240 - grow} y={250 - grow} width={1320 + grow * 2} height={330 + grow * 2} rx={60} />
    </g>
  );
  return (
    <svg viewBox="0 0 1800 640" className="absolute inset-0" style={{ width: w, height: h }} aria-hidden>
      <g transform="translate(180 90) scale(0.8)">
        {shapes(22, "#0f766e")}
        {shapes(0, "#ffffff")}
      </g>
    </svg>
  );
}

function Rainbow({ size }: { size: number }) {
  const bands = ["#ff7a59", "#ffd166", "#5eead4", "#7fd3fb"];
  return (
    <svg viewBox="0 0 200 110" style={{ width: size }} aria-hidden>
      {bands.map((c, i) => (
        <path key={c} d={`M${20 + i * 14} 105 A${80 - i * 14} ${80 - i * 14} 0 0 1 ${180 - i * 14} 105`} fill="none" stroke={c} strokeWidth="14" />
      ))}
    </svg>
  );
}

function Tagline({ size }: { size: number }) {
  return (
    <div className="font-display leading-none" style={{ fontSize: size }}>
      <span className="text-grape">Play</span>
      <span className="text-ink/40"> · </span>
      <span className="text-cherry">Shop</span>
      <span className="text-ink/40"> · </span>
      <span className="text-sun-dark">Celebrate</span>
    </div>
  );
}

// Round teal logo: the kids sitting on top of a circle with the white JiSi wordmark.
function RoundLogo({ d }: { d: number }) {
  return (
    <div className="relative" style={{ width: d, height: d * 1.18 }}>
      <div className="absolute inset-x-0 bottom-0 grid place-items-center rounded-full bg-grape shadow-xl" style={{ height: d, border: `${d * 0.04}px solid #fff` }}>
        <div className="font-display text-white" style={{ fontSize: d * 0.42, lineHeight: 0.8, paddingTop: d * 0.12 }}>
          <JiSiWordmark />
        </div>
      </div>
      <div className="absolute left-1/2 top-0 -translate-x-1/2" style={{ width: d * 0.62 }}>
        <JiSiKids className="h-auto w-full" />
      </div>
    </div>
  );
}

function IconTile({ bg, art, label }: { bg: string; art: ReactNode; label: ReactNode }) {
  return (
    <div className="flex flex-col items-center" style={{ width: 150 }}>
      <div className={`grid place-items-center overflow-hidden rounded-full ${bg} shadow-lg`} style={{ width: 112, height: 112, border: "6px solid #fff" }}>
        {art}
      </div>
      <div className="mt-2 text-center font-display text-[27px] leading-[1.02] text-ink">{label}</div>
    </div>
  );
}

const SIGN_V2: BannerDef[] = [
  {
    id: "sign-cloud",
    title: "Shop sign · cloud cut-out (corner balcony)",
    size: "signCloud",
    render: () => (
      <Frame size="signCloud" still className="bg-[#ff00ff]">
        <div className="absolute left-[230px] top-[4px]">
          <Rainbow size={400} />
        </div>
        <CloudShape w={1800} h={640} />
        <div className="absolute left-[250px] top-[290px] w-[210px]">
          <JiSiKids className="h-auto w-full" />
        </div>
        <Mascot className="absolute right-[300px] top-[150px] w-[100px] rotate-6" />
        <div className="absolute left-[450px] top-[150px] flex w-[760px] flex-col items-center text-center">
          <div className="font-display text-grape [text-shadow:0_6px_0_rgb(18_53_91/0.18)]" style={{ fontSize: 210, lineHeight: 0.8 }}>
            <JiSiWordmark />
          </div>
          <div className="mt-2 font-display uppercase text-cherry" style={{ fontSize: 84, lineHeight: 1, letterSpacing: "0.04em" }}>
            Play Zone
          </div>
          <div className="mt-3">
            <Tagline size={54} />
          </div>
        </div>
        <div className="absolute right-[230px] top-[300px] flex flex-col items-center gap-4">
          <FirstFloor size={42} />
          <SignPhone size={36} />
        </div>
      </Frame>
    ),
  },
  {
    id: "sign-wide",
    title: "Shop sign · white icon board (front parapet)",
    size: "signFront",
    render: () => (
      <Frame size="signFront" still className="bg-white">
        <Bunting top={0} count={44} />
        <svg viewBox="0 0 2520 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[92px] w-full" aria-hidden>
          <path d="M0 50 C 300 0, 600 100, 900 50 S 1500 0, 1800 50 S 2300 100, 2520 40 V120 H0 Z" fill="#14b8a6" />
          <path d="M0 80 C 350 40, 650 120, 1000 80 S 1650 40, 2000 80 S 2350 110, 2520 70 V120 H0 Z" fill="#0f766e" />
        </svg>
        <div className="absolute left-12 top-[16px]">
          <RoundLogo d={300} />
        </div>
        <div className="absolute left-[390px] top-[96px]">
          <div className="whitespace-nowrap font-display leading-none" style={{ fontSize: 138 }}>
            <span className="text-grape">
              <JiSiWordmark />
            </span>
            <span className="text-cherry"> PLAY</span>
            <span className="text-grape"> ZONE</span>
          </div>
          <div className="mt-4">
            <Tagline size={70} />
          </div>
        </div>
        <div className="absolute left-[1400px] top-[92px] flex gap-2">
          <IconTile bg="bg-grape" art={<SlideScene className="w-[150%] max-w-none" />} label={<>Soft<br />Play</>} />
          <IconTile bg="bg-cherry" art={<Car className="w-[78%]" color="#ffffff" />} label={<>Ride-on<br />Cars</>} />
          <IconTile bg="bg-sun" art={<span className="text-[60px] leading-none">🧸</span>} label={<>Toys &amp;<br />Books</>} />
          <IconTile bg="bg-sky" art={<PartyCake className="w-[70%]" />} label={<>Birthday<br />Parties</>} />
        </div>
        <div className="absolute right-12 top-[84px] flex flex-col items-end gap-5">
          <FirstFloor size={58} />
          <SignPhone size={50} />
        </div>
      </Frame>
    ),
  },
  {
    id: "sign-blade-round",
    title: "Shop sign · blade with round logo",
    size: "signBlade",
    render: () => (
      <Frame size="signBlade" still className="bg-grape">
        <div className="absolute inset-4 rounded-[36px] border-[6px] border-white/90" />
        <div className="absolute inset-x-0 top-[70px] flex flex-col items-center text-center">
          <RoundLogo d={420} />
          <div className="mt-10 font-display uppercase text-white" style={{ fontSize: 120, lineHeight: 0.92 }}>
            Play
            <br />
            Zone
          </div>
          <div className="mt-10 h-1.5 w-[440px] rounded-full bg-white/80" />
          <div className="mt-8 font-display leading-[1.05]" style={{ fontSize: 76 }}>
            <div className="text-white">Play</div>
            <div className="text-cherry">Shop</div>
            <div className="text-sun">Celebrate</div>
          </div>
          <div className="mt-10">
            <FirstFloor size={50} />
          </div>
          <div className="mt-6">
            <SignPhone size={42} />
          </div>
        </div>
        <svg viewBox="0 0 600 60" className="absolute inset-x-0 bottom-[60px] w-full" aria-hidden>
          <path d="M60 30 q 40 -30 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
        </svg>
      </Frame>
    ),
  },
];

/* ---------- opening announcement pieces ---------- */

// Change these two lines when the opening date and exact address are fixed.
const OPENING = { when: "Opening Soon!", where: `First Floor · ${BUSINESS.city}` };

function LightTagline({ size }: { size: number }) {
  return (
    <div className="font-display leading-none [text-shadow:0_3px_0_rgb(18_53_91/0.25)]" style={{ fontSize: size }}>
      <span className="text-white">Play</span>
      <span className="text-white/60"> · </span>
      <span className="text-cherry">Shop</span>
      <span className="text-white/60"> · </span>
      <span className="text-sun">Celebrate</span>
    </div>
  );
}

function OfferIcons({ tile, label }: { tile: number; label: number }) {
  const items: [string, ReactNode, ReactNode][] = [
    ["bg-white", <SlideScene key="s" className="w-[150%] max-w-none" />, <>Soft<br />Play</>],
    ["bg-cherry", <Car key="c" className="w-[78%]" color="#ffffff" />, <>Ride-on<br />Cars</>],
    ["bg-sun", <span key="t" style={{ fontSize: tile * 0.5, lineHeight: 1 }}>🧸</span>, <>Toys &amp;<br />Books</>],
    ["bg-white", <PartyCake key="p" className="w-[70%]" />, <>Birthday<br />Parties</>],
  ];
  return (
    <div className="flex justify-center" style={{ gap: tile * 0.35 }}>
      {items.map(([bg, art, text], i) => (
        <div key={i} className="flex flex-col items-center">
          <div
            className={`grid place-items-center overflow-hidden rounded-full ${bg} shadow-xl`}
            style={{ width: tile, height: tile, border: `${tile * 0.05}px solid #fff` }}
          >
            {art}
          </div>
          <div className="mt-2 text-center font-display leading-[1.02] text-white [text-shadow:0_2px_8px_rgb(15_118_110/0.6)]" style={{ fontSize: label }}>
            {text}
          </div>
        </div>
      ))}
    </div>
  );
}

function WherePill({ size }: { size: number }) {
  return (
    <div className="rotate-[-2deg] rounded-full bg-sun font-display text-ink shadow-xl" style={{ fontSize: size, padding: `${size * 0.22}px ${size * 0.7}px` }}>
      📍 {OPENING.where} <span className="text-cherry">↑</span>
    </div>
  );
}

// Survey for everyone (Google Form). QR in /public/qr-survey.svg points to https://forms.gle/jiejcRve7CuJjSju5
function SurveyQr({ qr }: { qr: number }) {
  return (
    <div className="flex items-center rounded-3xl bg-white text-left shadow-xl" style={{ gap: qr * 0.14, padding: qr * 0.1 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/qr-survey.svg" alt="QR code for our survey" style={{ width: qr, height: qr }} />
      <div className="font-display leading-[1.05] text-ink" style={{ fontSize: qr * 0.2, paddingRight: qr * 0.08 }}>
        <span className="text-cherry">Tell us what</span>
        <br />
        you&apos;d love!
        <div className="font-sans font-bold text-ink" style={{ fontSize: qr * 0.12, marginTop: qr * 0.07 }}>
          Parents, students &amp; everyone
        </div>
        <div className="font-sans font-bold text-ink/70" style={{ fontSize: qr * 0.12, marginTop: qr * 0.02 }}>
          📝 Scan · 2-min survey
        </div>
      </div>
    </div>
  );
}

// Opening banners: city only (no street address, no prices; the age is on the round badge).
function CityPill({ size }: { size: number }) {
  return (
    <div className="rotate-[-2deg] rounded-full bg-sun font-display text-ink shadow-xl" style={{ fontSize: size, padding: `${size * 0.22}px ${size * 0.7}px` }}>
      📍 {BUSINESS.city}
    </div>
  );
}

function TrustLine({ size }: { size: number }) {
  return (
    <div className="rounded-full bg-ink/75 font-bold text-white" style={{ fontSize: size, padding: `${size * 0.3}px ${size * 0.9}px` }}>
      ✅ Safe · Soft · Clean · CCTV · Seating for parents
    </div>
  );
}

// Round sticker with one key fact, used instead of a lone decorative balloon in the top corner.
function InfoSticker({ top, bottom, size = 150, className = "" }: { top: string; bottom: string; size?: number; className?: string }) {
  return (
    <div
      className={`grid rotate-[10deg] place-items-center rounded-full bg-sun text-center text-ink shadow-xl ${className}`}
      style={{ width: size, height: size, border: `${size * 0.05}px dashed #ffffff`, outline: `${size * 0.04}px solid var(--color-sun)` }}
    >
      <div className="font-display leading-[0.95]">
        <div style={{ fontSize: size * 0.17 }}>{top}</div>
        <div className="text-cherry" style={{ fontSize: size * 0.27 }}>
          {bottom}
        </div>
      </div>
    </div>
  );
}

// Small confetti specks in the bunting colours, for the empty side spaces.
// Each item: [left px, top px, kind (0 dot, 1 strip), colour index, rotation].
type Speck = [number, number, 0 | 1, number, number];
function Specks({ items }: { items: Speck[] }) {
  return (
    <>
      {items.map(([x, y, kind, c, r], i) => (
        <span
          key={i}
          className={`absolute ${BUNTING[c % BUNTING.length]} ${kind ? "rounded-sm" : "rounded-full"} opacity-80`}
          style={{ left: x, top: y, width: kind ? 9 : 13, height: kind ? 22 : 13, transform: `rotate(${r}deg)` }}
        />
      ))}
    </>
  );
}

const POST_SPECKS: Speck[] = [
  [70, 470, 1, 0, 20], [190, 520, 0, 1, 0], [120, 660, 1, 3, -30], [215, 740, 0, 4, 0], [60, 780, 0, 0, 0],
  [880, 545, 0, 4, 0], [1000, 580, 1, 1, 35], [870, 690, 1, 0, -20], [1010, 760, 0, 3, 0], [930, 800, 0, 1, 0],
];
const STORY_SPECKS: Speck[] = [
  [70, 1010, 1, 0, 20], [130, 1150, 0, 1, 0], [60, 1270, 1, 3, -30], [150, 1360, 0, 4, 0], [120, 840, 0, 0, 0],
  [960, 870, 0, 4, 0], [1010, 1010, 1, 1, 35], [940, 1160, 0, 0, 0], [1015, 1290, 1, 3, -20], [930, 1380, 0, 1, 0],
];

/* ---------- print pamphlets: parents (A5, 2 sides) and school trips (A4) ---------- */

// Printed links. Placeholders for now: change here when the domain and Instagram handle are final.
const PRINT_LINKS = { web: "jisiplayzone.netlify.app", insta: "@jisiplayzone" };

function PamphletFooter({ h = 196 }: { h?: number }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink px-12 text-white" style={{ height: h }}>
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#25d366]">
            <WhatsAppIcon className="h-10 w-10" />
          </span>
          <span className="font-display text-[50px] leading-none">{BUSINESS.phoneDisplay}</span>
        </div>
        <div className="mt-2 text-[24px] font-semibold text-white/80">
          📍 First Floor, {BUSINESS.city} · Mon–Fri 11–8 · Sat–Sun 10–9
        </div>
        <div className="mt-1 flex gap-6 text-[24px] font-bold text-sun">
          <span>🌐 {PRINT_LINKS.web}</span>
          <span>📸 {PRINT_LINKS.insta}</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <div className="rounded-2xl bg-white p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr-whatsapp.svg" alt="QR code to chat with us on WhatsApp" style={{ width: 124, height: 124 }} />
        </div>
        <div className="font-display text-[24px] leading-tight text-white">
          Scan to
          <br />
          <span className="text-[#25d366]">WhatsApp</span>
          <br />
          us
        </div>
      </div>
    </div>
  );
}

function SectionHead({ en, light = false }: { en: string; light?: boolean }) {
  return (
    <div>
      <div className={`font-display text-[54px] leading-none ${light ? "text-white" : "text-grape"}`}>{en}</div>
    </div>
  );
}

function Benefit({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="flex gap-4 rounded-[32px] bg-white px-5 py-4 shadow-lg">
      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-lilac text-[44px]">{icon}</div>
      <div className="min-w-0">
        <div className="font-display text-[36px] leading-none text-ink">{title}</div>
        <div className="mt-1 text-[22px] font-semibold leading-snug text-ink/75">{text}</div>
      </div>
    </div>
  );
}

const PAMPHLETS: BannerDef[] = [
  {
    id: "pamphlet-parents-front",
    title: "Pamphlet for parents · A5 front",
    size: "a5",
    render: () => (
      <Frame size="a5" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={20} />
        <Cloud className="absolute left-4 top-[250px] w-32 opacity-80" color="#ffffff" />
        <InfoSticker top="Ages" bottom="1–12" size={150} className="absolute right-10 top-[96px]" />
        <Star className="absolute left-14 top-[470px] w-12" />
        <div className="absolute inset-x-0 top-[100px] flex flex-col items-center text-center text-white">
          <KidsLogo kidsW={200} jisi={168} />
          <div className="mt-4">
            <LightTagline size={50} />
          </div>
          <div className="mt-6 font-display text-[70px] leading-[0.95] [text-shadow:0_4px_0_rgb(18_53_91/0.3)]">
            Kuppam&apos;s Indoor
            <br />
            Soft Play Zone
          </div>
          <div className="mt-5">
            <WherePill size={38} />
          </div>
          <div className="mt-5">
            <Attractions size={136} gap={22} labelSize={26} />
          </div>
          <div className="mt-6 rotate-[-2deg] rounded-full bg-sun px-8 py-2 font-display text-[36px] leading-tight text-ink shadow-xl">
            🎉 Opening offer prices
          </div>
          <div className="mt-2 flex items-center gap-5">
            <PriceBurst t={WEEKDAY} color="var(--color-sun)" size={230} rotate={-6} />
            <PriceBurst t={WEEKEND} color="#ffffff" size={230} rotate={5} />
            <div className="flex flex-col gap-3 text-left">
              <RidesFeature size={0.72} />
              <div className="rounded-full bg-white px-6 py-3 font-display text-[26px] leading-tight text-ink shadow-xl">
                👶 Under 3 yrs: 20% off weekdays
              </div>
            </div>
          </div>
          <div className="mt-4 text-[26px] font-bold">Open all 7 days · 🧦 Socks compulsory</div>
          <div className="mt-6 flex rotate-[-2deg] items-center gap-4 rounded-full bg-cherry px-10 py-4 shadow-xl">
            <span className="text-[50px] leading-none">🎂</span>
            <span className="font-display text-[46px] leading-none text-white">
              Birthday parties at just <span className="text-sun">{inr(BASIC.price)}</span>
            </span>
          </div>
        </div>
        <PamphletFooter />
      </Frame>
    ),
  },
  {
    id: "pamphlet-parents-back",
    title: "Pamphlet for parents · A5 back",
    size: "a5",
    render: () => (
      <Frame size="a5" still className="bg-cream">
        <Bunting top={0} count={20} />
        <div className="absolute inset-x-12 top-[90px]">
          <SectionHead en="Why parents love JiSi" />
          <div className="mt-5 grid grid-cols-2 gap-4">
            <Benefit icon="🛡️" title="Safe & soft" text="Fully padded play area, CCTV and caring staff." />
            <Benefit icon="🎉" title="Non-stop fun" text="Slides, ball pool, trampoline, sandpit and rides." />
            <Benefit icon="🪑" title="Parents relax" text="Seating next to the play area to watch your little ones." />
            <Benefit icon="🧼" title="Clean & hygienic" text="Socks-only play area, cleaned and sanitised regularly." />
          </div>

          <div className="mt-10">
            <SectionHead en="Membership Passes" />
          </div>
          <div className="mt-8">
            <MemberCards compact />
          </div>

          <div className="mt-9 flex items-center gap-6 rounded-[36px] bg-grape px-8 py-6 text-white shadow-xl">
            <span className="text-[70px] leading-none">🧸</span>
            <div className="min-w-0">
              <div className="font-display text-[44px] leading-none">Toys · Story Books · Return Gifts</div>
              <div className="mt-1 text-[24px] font-semibold text-white/85">Shop at our counter while the kids play</div>
            </div>
          </div>
        </div>
        <PamphletFooter />
      </Frame>
    ),
  },
  {
    id: "flyer-school-trips",
    title: "School trip flyer for principals · A4",
    size: "a4",
    render: () => (
      <Frame size="a4" still className="bg-cream">
        <div className={`absolute inset-x-0 top-0 h-[380px] ${PRINT_BG}`}>
          <SunRays />
          <Bunting top={0} count={20} />
          <InfoSticker top="Ages" bottom="1–12" size={150} className="absolute right-12 top-[100px]" />
          <div className="absolute left-12 top-[104px]">
            <KidsLogo kidsW={150} jisi={124} />
          </div>
          <div className="absolute inset-x-12 top-[262px] text-white">
            <div className="font-display text-[80px] leading-none [text-shadow:0_4px_0_rgb(18_53_91/0.3)]">School &amp; Group Trips</div>
          </div>
        </div>

        <div className="absolute inset-x-12 top-[400px]">
          <div className="text-[20px] font-extrabold uppercase tracking-[0.14em] text-cherry">For principals, directors &amp; school management</div>
          <p className="mt-1 text-[27px] font-semibold leading-snug text-ink">
            Dear Sir / Madam, bring your students for a fun, safe and active morning at <b>JiSi Play Zone</b>, Kuppam&apos;s indoor soft play
            centre for children aged 1–12.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Benefit icon="🤸" title="Active play" text="Climbing, sliding and jumping build balance, strength and coordination." />
            <Benefit icon="🛡️" title="Safe & supervised" text="Fully padded play area, CCTV and trained staff watching every group." />
            <Benefit icon="🤝" title="Teamwork" text="Children learn to share, take turns and play together." />
            <Benefit icon="🧼" title="Clean & hygienic" text="Socks-only play area, cleaned and sanitised regularly." />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-6">
            <div>
              <div className="font-display text-[40px] leading-none text-grape">What the trip includes</div>
              <ul className="mt-3 space-y-1.5 text-[24px] font-semibold text-ink">
                <li>✅ 1 hour of supervised play</li>
                <li>✅ Ball pool, slides, trampoline</li>
                <li>✅ Sandpit, soft climbing, tunnel slide</li>
                <li>✅ Car &amp; bike rides</li>
                <li>✅ Seating for teachers by the play area</li>
              </ul>
            </div>
            <div>
              <div className="font-display text-[40px] leading-none text-grape">Good to know</div>
              <ul className="mt-3 space-y-1.5 text-[24px] font-semibold text-ink">
                <li>🕚 Weekday mornings, 11 am – 3 pm</li>
                <li>👧 Groups of 20–40 children</li>
                <li>📅 Book your date in advance</li>
                <li>🧦 Socks compulsory for children</li>
                <li>👶 Under-3s with a diaper and an adult</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-6 rounded-[40px] bg-cherry px-10 py-4 text-white shadow-xl">
            <div className="min-w-0">
              <div className="font-display text-[50px] leading-none">Special group price</div>
              <div className="mt-2 text-[26px] font-semibold">Call or WhatsApp us for a quote and to book a date.</div>
            </div>
            <span className="text-[90px] leading-none">🎒</span>
          </div>
        </div>
        <PamphletFooter />
      </Frame>
    ),
  },
];

/* ---------- the banners ---------- */

export const BANNERS: BannerDef[] = [
  ...PAMPHLETS,
  ...PRINT_BANNERS,
  ...SIGN_BANNERS,
  ...SIGN_V2,
  {
    id: "opening-post",
    title: "Opening Soon · Instagram post",
    size: "post",
    render: () => (
      <Frame size="post" className="ig-anim bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={20} />
        <Cloud className="absolute left-6 top-[300px] w-36 opacity-80" color="#ffffff" />
        <Cloud className="absolute right-6 top-[420px] w-32 opacity-70" color="#ffffff" />
        <Star className="absolute left-16 top-[560px] w-12" />
        <Star className="absolute right-20 top-[620px] w-9" />
        <Specks items={POST_SPECKS} />
        <InfoSticker top="Ages" bottom="1–12" size={140} className="absolute right-12 top-[110px]" />
        <div className="relative flex flex-col items-center pt-[124px] text-center text-white">
          <KidsLogo kidsW={180} jisi={156} hideName />
          <div className="mt-4">
            <LightTagline size={50} />
          </div>
          <h1 className="mt-4 font-display text-[112px] leading-[0.9] [text-shadow:0_6px_24px_rgb(15_118_110/0.55)]">{OPENING.when}</h1>
          <div className="mt-6">
            <CityPill size={42} />
          </div>
          <div className="mt-6">
            <OfferIcons tile={108} label={26} />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-[120px] h-[16px] bg-[repeating-linear-gradient(90deg,#ffffff_0_40px,var(--color-grape)_40px_80px)] opacity-80" />
        {/* cars drive across the road, bonnet first (the Car art faces left, so the right-going car is mirrored), passing behind the survey card */}
        <div className="ig-drive-back absolute bottom-[130px] left-0">
          <Car className="w-28 animate-bob [animation-delay:-1s]" color="var(--color-sun)" />
        </div>
        <div className="ig-drive absolute bottom-[130px] left-0">
          <Car className="w-32 -scale-x-100 animate-bob" color="var(--color-cherry)" balloons />
        </div>
        <div className="absolute inset-x-0 bottom-[128px] flex justify-center">
          <SurveyQr qr={124} />
        </div>
        <ContactBar text="WhatsApp us for opening updates" />
      </Frame>
    ),
  },
  {
    id: "opening-story",
    title: "Opening Soon · WhatsApp status / Instagram story",
    size: "story",
    render: () => (
      <Frame size="story" className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={20} />
        <Cloud className="absolute left-8 top-[520px] w-44 opacity-80" color="#ffffff" />
        <Cloud className="absolute right-8 top-[700px] w-40 opacity-70" color="#ffffff" />
        <Star className="absolute left-20 top-[900px] w-14" />
        <Star className="absolute right-16 top-[1080px] w-10" />
        <Specks items={STORY_SPECKS} />
        <InfoSticker top="Ages" bottom="1–12" size={170} className="absolute right-14 top-[150px]" />
        <div className="relative z-10 flex flex-col items-center pt-[160px] text-center text-white">
          <KidsLogo kidsW={230} jisi={176} hideName />
          <div className="mt-6">
            <LightTagline size={64} />
          </div>
          <h1 className="mt-8 font-display text-[164px] leading-[0.88] [text-shadow:0_6px_24px_rgb(15_118_110/0.55)]">
            Opening
            <br />
            Soon!
          </h1>
          <div className="mt-7">
            <CityPill size={50} />
          </div>
          <div className="mt-8">
            <OfferIcons tile={144} label={34} />
          </div>
          <div className="mt-10">
            <TrustLine size={28} />
          </div>
          <div className="mt-10">
            <SurveyQr qr={210} />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-[120px] h-[300px]">
          <HeroScene className="absolute inset-0 h-full w-full" />
        </div>
        <ContactBar text="WhatsApp us for opening updates" />
      </Frame>
    ),
  },
  {
    id: "tickets-post",
    title: "Play Time Tickets · Instagram post",
    size: "post",
    render: () => (
      <Frame size="post" className="bg-sky-soft">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <div className="relative px-14 pt-12">
          <div className="flex items-center justify-between">
            <Brand scale={0.9} />
            <span className="rotate-3 rounded-full bg-cherry px-7 py-2 font-display text-[36px] text-white shadow-lg">Open all 7 days</span>
          </div>
          <h1 className="mt-4 font-display text-[84px] leading-none text-ink">
            Play Time <span className="text-grape">Tickets</span>
          </h1>
          <div className="mt-5">
            <TicketCards compact />
          </div>
          <div className="mt-5">
            <RidesStrip />
          </div>
          <p className="mt-4 text-center text-[26px] font-semibold text-ink/75">
            🧦 Socks compulsory for kids · 👶 Toddlers (1–3 yrs) 20% off on weekdays
          </p>
        </div>
        <ContactBar />
      </Frame>
    ),
  },
  {
    id: "membership-post",
    title: "Membership Cards · Instagram post",
    size: "post",
    render: () => (
      <Frame size="post" className="bg-grape">
        <div className="absolute inset-0 bg-confetti opacity-30" />
        <Star className="absolute right-16 top-16 w-14" />
        <div className="relative px-12 pt-12 text-white">
          <Brand light scale={0.9} />
          <h1 className="mt-6 font-display text-[100px] leading-[0.95]">
            Play More, <span className="text-sun">Pay Less!</span>
          </h1>
          <p className="mt-2 text-[34px] font-semibold text-white/90">Membership cards · use any day, Monday to Sunday</p>
          <div className="mt-12">
            <MemberCards />
          </div>
          <p className="mt-8 text-center text-[30px] font-bold text-sun">🧦 Free socks on your first visit with every card</p>
        </div>
        <ContactBar text="Get your card on WhatsApp" />
      </Frame>
    ),
  },
  {
    id: "birthday-post",
    title: `Birthday at ${inr(BASIC.price)} · Instagram post`,
    size: "post",
    render: () => (
      <Frame size="post" className="bg-pink-soft">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <Bunting top={0} count={20} />
        <div className="relative flex px-12 pt-24">
          <div className="w-[560px]">
            <Brand scale={0.85} />
            <div className="mt-6 inline-block rotate-[-3deg] rounded-full bg-grape px-6 py-2 font-display text-[34px] text-white">
              🎉 Birthday parties
            </div>
            <h1 className="mt-4 font-display text-[78px] leading-[0.95] text-ink">Celebrate your birthday at just</h1>
            <div className="font-display text-[190px] leading-[0.85] text-cherry-dark">{inr(BASIC.price)}</div>
          </div>
          <PartyScene className="-mr-6 mt-10 w-[480px] flex-1" accent="var(--color-grape)" />
        </div>
        <div className="relative mx-12 mt-6 rounded-[44px] bg-white px-10 py-7 shadow-xl">
          <BirthdayList />
        </div>
        <p className="relative mt-5 text-center text-[26px] font-bold text-ink/80">
          🏰 Full play area booking also available · Add-ons: cake, snacks, return gifts & more
        </p>
        <ContactBar text="Book your date & time slot" />
      </Frame>
    ),
  },
  {
    id: "birthday-story",
    title: `Birthday at ${inr(BASIC.price)} · WhatsApp status / Instagram story`,
    size: "story",
    render: () => (
      <Frame size="story" className="bg-pink-soft">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <Bunting top={0} count={20} />
        <Mascot className="absolute left-10 top-[720px] w-24" color="var(--color-sun)" />
        <Mascot className="absolute right-10 top-[640px] w-20" color="var(--color-grape)" />
        <div className="relative flex flex-col items-center pt-32 text-center">
          <Brand scale={1.2} />
          <div className="mt-10 rotate-[-3deg] rounded-full bg-grape px-10 py-3 font-display text-[48px] text-white">🎉 Birthday parties</div>
          <h1 className="mt-6 font-display text-[100px] leading-[0.95] text-ink">
            Celebrate your
            <br />
            birthday at just
          </h1>
          <div className="font-display text-[260px] leading-[0.85] text-cherry-dark">{inr(BASIC.price)}</div>
        </div>
        <PartyScene className="relative mx-auto mt-0 w-[600px]" accent="var(--color-grape)" />
        <div className="relative mx-14 mt-2 rounded-[48px] bg-white px-12 py-9 shadow-xl">
          <BirthdayList />
          <div className="mt-6 border-t-2 border-dashed border-pink-soft pt-5 text-[30px] font-semibold text-ink/80">
            <b className="text-ink">Add-ons:</b> {ADDON_TEXT}
          </div>
        </div>
        <p className="relative mt-6 text-center text-[32px] font-bold text-grape">🏰 Full play area booking also available</p>
        <ContactBar text="Book your date & time slot" />
      </Frame>
    ),
  },
  {
    id: "all-story",
    title: "Everything in one · WhatsApp status / Instagram story",
    size: "story",
    render: () => (
      <Frame size="story" className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <Bunting top={0} count={20} />
        <div className="relative px-12 pt-24">
          <div className="flex items-center justify-between">
            <Brand light scale={1.05} />
            <span className="rotate-3 rounded-full bg-sun px-7 py-2 font-display text-[36px] text-ink shadow-lg">Open all 7 days</span>
          </div>
          <h1 className="mt-4 font-display text-[84px] leading-[0.95] text-white [text-shadow:0_4px_18px_rgb(15_118_110/0.5)]">
            Jump, Slide <span className="text-sun">&amp; Play!</span>
          </h1>

          <h2 className="mt-4 font-display text-[48px] text-white">🎟️ Play time tickets</h2>
          <div className="mt-2">
            <TicketCards compact />
          </div>
          <div className="mt-6">
            <RidesStrip />
          </div>

          <h2 className="mt-5 font-display text-[48px] text-ink">💳 Membership cards</h2>
          <div className="mt-8">
            <MemberCards compact />
          </div>

          <div className="sticker mt-5 flex items-center gap-5 rounded-[44px] bg-pink-soft px-7 py-3">
            <PartyScene className="w-52 shrink-0" accent="var(--color-grape)" />
            <div className="leading-tight">
              <div className="text-[28px] font-bold uppercase text-ink/70">🎂 Birthday parties at just</div>
              <div className="font-display text-[100px] leading-none text-cherry-dark">{inr(BASIC.price)}</div>
              <div className="text-[24px] font-semibold text-ink/75">Party area 2 hrs + basic decoration · up to 20 guests</div>
            </div>
          </div>
        </div>
        <ContactBar />
      </Frame>
    ),
  },
  {
    id: "rides-post",
    title: "Fun Rides · Instagram post",
    size: "post",
    render: () => (
      <Frame size="post" className="bg-sun-soft">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <div className="relative flex flex-col items-center px-12 pt-14 text-center">
          <Brand scale={0.95} />
          <h1 className="mt-8 font-display text-[120px] leading-[0.9] text-ink">
            Vroom <span className="text-cherry-dark">Vroom!</span>
          </h1>
          <p className="mt-3 text-[38px] font-semibold text-ink/80">{RIDES.types} rides · mix &amp; match</p>
          <div className="mt-12 flex items-end justify-center gap-12">
            <Car className="w-[400px]" />
            <Bike className="w-[260px]" color="var(--color-grape)" />
          </div>
          <div className="mt-10 rounded-[48px] bg-grape px-14 py-5 text-white shadow-xl">
            <span className="font-display text-[150px] leading-none text-sun">{inr(RIDES.price)}</span>
            <span className="ml-4 font-display text-[54px]">for {RIDES.rounds} rounds</span>
          </div>
          <p className="mt-6 text-[30px] font-bold text-ink/70">Rides are sold separately at the counter</p>
        </div>
        <ContactBar />
      </Frame>
    ),
  },
];
