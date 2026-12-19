// Social media banners (Instagram posts & WhatsApp / Instagram stories) built from the website cartoons.
// Every banner is drawn at its real pixel size (1080 wide) so it can be saved as an image.
import type { ReactNode } from "react";
import { BIRTHDAY_ADDONS, BIRTHDAY_OPTIONS, BUSINESS, MEMBERSHIPS, PRICING } from "@/data/site";
import { PartyCake, Rocket, SlideScene, SunFace, TrampolineScene, Trophy } from "./Illustrations";
import { BallPitScene, BridgeScene, CaterpillarScene, ClimbScene, HeroScene, PartyScene, PunchingBagScene, SandpitScene, SwingsOnlyScene } from "./Scenes";
import { JiSiKids } from "./Kids";
import { SHOP_LABELS } from "./ShopLabels";
import { FloorSticker, HeightChartSticker, PhotoFrameSticker, WingsSticker } from "./WallStickers";
import { JiSiWordmark, KidsWordmark, PlayShopCelebrate } from "./Wordmark";
import { Bike, Car, Cloud, Mascot, Star, WhatsAppIcon } from "./ui";

// Local copy: the one in ui.tsx is a client-module function and can't be called while rendering on the server.
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const BASIC = { ...BIRTHDAY_OPTIONS[0], price: BIRTHDAY_OPTIONS[0].price ?? 1999 };
const [WEEKDAY, WEEKEND] = PRICING.tickets;
const RIDES = PRICING.rides;
const MEMBER_ART = { rocket: Rocket, trophy: Trophy, sun: SunFace } as const;
const BUNTING = ["bg-sun", "bg-cherry", "bg-sky", "bg-grass", "bg-tangerine"];

// CSS pixel size of each format. Print banners are saved at 3-4x this for sharp printing.
export const SIZES = {
  post: { w: 1080, h: 1080, label: "Instagram post · 1080 × 1080" },
  story: { w: 1080, h: 1920, label: "WhatsApp status / story · 1080 × 1920" },
  flex: { w: 1800, h: 900, label: "Print flex banner · 6 × 3 ft" },
  poster: { w: 1200, h: 1800, label: "Print poster · 2 × 3 ft" },
  posterWide: { w: 1500, h: 1000, label: "Print poster · 3 × 2 ft (landscape)" },
  nameBoard: { w: 1600, h: 800, label: "Name board · 8 × 4 ft" },
  wallBoard: { w: 2000, h: 800, label: "Wall banner · 10 × 4 ft" },
  card: { w: 1050, h: 600, label: "Visiting card · 3.5 × 2 in" },
  memberCard: { w: 1070, h: 675, label: "Membership card · 85.6 × 54 mm (PVC card size)" },
  strip: { w: 2520, h: 180, label: "Name board · bottom strip · 7 ft × 6 in" },
  ledSquare: { w: 900, h: 900, label: "Standing LED board · 3 × 3 ft" },
  logo: { w: 1000, h: 1000, label: "Logo · square" },
  stickerWings: { w: 1200, h: 1092, label: "Wall sticker · balloon wings · 6 × 5.46 ft" },
  stickerFloor: { w: 600, h: 600, label: "Floor sticker · 2 ft round" },
  stickerFrame: { w: 1200, h: 1050, label: "Wall sticker · photo frame · 4 × 3.5 ft" },
  stickerHeight: { w: 500, h: 1200, label: "Wall sticker · height chart · 2.5 × 6 ft (true scale)" },
  a5: { w: 1080, h: 1527, label: "Pamphlet · A5 (148 × 210 mm)" },
  sunboard: { w: 1200, h: 1200, label: "Sunboard · 2 × 2 ft" },
  standee: { w: 1000, h: 2000, label: "Welcome standee · 2 × 4 ft" },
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

// The one name logo, used everywhere: the kids on the left, "JiSi" over "PLAY ZONE" on the right,
// with the kids' feet level with the bottom of PLAY ZONE. Every size follows the JiSi letter size.
function NameLogo({
  jisi,
  name = "text-sun",
  zone = "text-white",
  shadow = "",
  hideName = false,
  top = 0,
}: {
  jisi: number;
  name?: string;
  zone?: string;
  shadow?: string;
  hideName?: boolean;
  top?: number; // room above for the balloons on the i's
}) {
  return (
    <div className="flex items-end" style={{ gap: jisi * 0.07, paddingTop: top }}>
      <JiSiKids hd height={Math.round(jisi * 1.02)} />
      {/* pull the text down by the room under the capital letters, so the feet and the letters end on one line */}
      <div className="leading-none" style={{ marginBottom: -jisi * 0.27 * 0.092 }}>
        <div className={`font-display ${name} ${shadow}`} style={{ fontSize: jisi, lineHeight: 0.8 }}>
          {hideName ? <KidsWordmark /> : <JiSiWordmark />}
        </div>
        <div className={`font-extrabold uppercase ${zone}`} style={{ fontSize: jisi * 0.27, letterSpacing: "0.2em", marginTop: jisi * 0.05 }}>
          Play Zone
        </div>
      </div>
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
    <NameLogo jisi={76 * scale} top={22 * scale} name={light ? "text-sun" : "text-grape"} zone={light ? "text-white" : "text-ink/75"} />
  );
}

// Short shop address for banners that show where to find us.
const ADDRESS = ["First Floor, Sri Krishna Traders Building", "Nethaji Road, beside Bheema Restaurant", "Kuppam – 517 425"];

// Instagram glyph (rounded square, lens, dot) in Instagram's colours, next to our handle.
function InstagramIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className="inline-block shrink-0">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset="0.05" stopColor="#fdf497" />
          <stop offset="0.45" stopColor="#fd5949" />
          <stop offset="0.6" stopColor="#d6249f" />
          <stop offset="0.9" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill="url(#ig-grad)" />
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" fill="none" stroke="#fff" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" strokeWidth="1.9" />
      <circle cx="16.6" cy="7.4" r="1.15" fill="#fff" />
    </svg>
  );
}

// `place`: right side shows the city, the short address, or nothing (then the phone sits in the middle).
// `insta`: also show our Instagram handle in the middle (for boards people read up close, like the wall banner).
function ContactBar({ text = "Book on WhatsApp", place = "city", insta = false }: { text?: string; place?: "city" | "address" | "none"; insta?: boolean }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 flex items-center ${place === "none" ? "justify-center" : "justify-between"} bg-ink px-14 text-white`} style={{ height: 120 }}>
      <div className="flex items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[#25d366]">
          <WhatsAppIcon className="h-10 w-10" />
        </span>
        <div className="leading-tight">
          <div className="text-[22px] font-semibold text-white/70">{text}</div>
          <div className="font-display text-[40px] leading-none">{BUSINESS.phoneDisplay}</div>
        </div>
      </div>
      {insta && (
        <div className="leading-tight">
          <div className="text-[22px] font-semibold text-white/70">Follow us on Instagram</div>
          <div className="flex items-center gap-3 font-display text-[40px] leading-none">
            <InstagramIcon size={40} />
            {PRINT_LINKS.insta}
          </div>
        </div>
      )}
      {place === "address" && (
        <div className="text-right leading-tight">
          <div className="font-display text-[34px] leading-none text-sun">📍 {ADDRESS[0]}</div>
          <div className="mt-1.5 text-[24px] font-semibold text-white/85">{ADDRESS[1]}</div>
          <div className="text-[24px] font-semibold text-white/85">{ADDRESS[2]}</div>
        </div>
      )}
      {place === "city" && (
        <div className="text-right leading-tight">
          <div className="text-[22px] font-semibold text-white/70">Play · Shop · Celebrate</div>
          <div className="font-display text-[36px] leading-none text-sun">📍 {BUSINESS.city}</div>
        </div>
      )}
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
function KidsLogo({ jisi, hideName = false }: { jisi: number; hideName?: boolean }) {
  return (
    <NameLogo jisi={jisi} hideName={hideName} shadow="[text-shadow:0_6px_0_rgb(18_53_91/0.35)]" />
  );
}

// Round icons of the attractions (cartoons from the website). The last one, "& many more", always stays last.
const ICONS = [
  { label: "Ball pool", Art: BallPitScene },
  { label: "Slides", Art: SlideScene },
  { label: "Trampoline", Art: TrampolineScene },
  { label: "Sandpit", Art: SandpitScene },
  { label: "Soft climbing", Art: ClimbScene },
  { label: "Swings", Art: SwingsOnlyScene },
  { label: "Punching\nbags", Art: PunchingBagScene },
  // Role play is not open yet. When it is, add it here (and import RolePlayScene again at the top):
  // { label: "Role play", Art: RolePlayScene },
  { label: "Caterpillar\n& many more", Art: CaterpillarScene },
];

function Attractions({ size, gap, labelSize }: { size: number; gap: number; labelSize: number }) {
  return (
    <div className="flex" style={{ gap }}>
      {ICONS.map(({ label, Art }) => (
        <div key={label} className="flex flex-col items-center">
          <div className="grid place-items-center overflow-hidden rounded-full border-[6px] border-white bg-white shadow-xl" style={{ width: size, height: size }}>
            <Art className="w-[125%] max-w-none" />
          </div>
          <div className="mt-2 whitespace-pre text-center font-display leading-none text-white" style={{ fontSize: labelSize }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function PriceBurst({ t, color, size, rotate, te = false }: { t: typeof WEEKDAY; color: string; size: number; rotate: number; te?: boolean }) {
  const k = size / 320;
  return (
    <Burst size={size} color={color} rotate={rotate}>
      <div className="font-bold uppercase text-ink" style={{ fontSize: 30 * k, lineHeight: te ? 1.5 : undefined }}>
        {te ? PAMPHLET_TEXT.te.days[t === WEEKDAY ? 0 : 1] : t.days}
      </div>
      <div className="font-display text-ink" style={{ fontSize: 112 * k, lineHeight: 0.95 }}>
        {inr(t.price)}
      </div>
      <div className="whitespace-nowrap font-bold text-ink/80" style={{ fontSize: (te ? 21 : 24) * k, lineHeight: te ? 1.6 : undefined }}>
        {te ? PAMPHLET_TEXT.te.perHour : "per child / hour"}
      </div>
    </Burst>
  );
}

// Party price always carries this note.
const TC = "*Conditions apply";

function BirthdayBurst({ size, rotate, te = false }: { size: number; rotate: number; te?: boolean }) {
  const k = size / 380;
  return (
    <Burst size={size} color={CORAL} rotate={rotate} spikes={24}>
      <div className="whitespace-nowrap font-display text-white" style={{ fontSize: (te ? 38 : 42) * k, lineHeight: te ? 1.35 : 1.02 }}>
        {te ? "🎉 పార్టీ హాల్" : "🎉 Party hall"}
        <br />+ {te ? "అలంకరణ" : "decoration"}
      </div>
      <div className="my-1.5 font-display text-sun [text-shadow:0_5px_0_rgb(18_53_91/0.35)]" style={{ fontSize: (BASIC.price >= 1000 ? 98 : 120) * k, lineHeight: 0.95 }}>
        {inr(BASIC.price)}
        <sup style={{ fontSize: 0.4 * (BASIC.price >= 1000 ? 98 : 120) * k }}>*</sup>
      </div>
      <div className="font-semibold text-white/85" style={{ fontSize: 20 * k }}>
        {te ? PAMPHLET_TEXT.te.tc : TC}
      </div>
    </Burst>
  );
}

// Rides / membership lines with a cartoon on the left.
function Feature({ art, title, sub, size = 1 }: { art: ReactNode; title: ReactNode; sub?: string; size?: number }) {
  return (
    <div className="flex items-center rounded-full bg-white shadow-xl" style={{ gap: 14 * size, padding: `${10 * size}px ${28 * size}px ${10 * size}px ${14 * size}px` }}>
      <div className="grid shrink-0 place-items-center rounded-full bg-lilac" style={{ width: 84 * size, height: 84 * size }}>
        {art}
      </div>
      <div className="leading-tight">
        <div className="whitespace-nowrap font-display text-ink" style={{ fontSize: 36 * size }}>
          {title}
        </div>
        {sub && (
          <div className="whitespace-nowrap font-semibold text-ink/65" style={{ fontSize: 22 * size }}>
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}

const RidesFeature = ({ size, te = false }: { size?: number; te?: boolean }) => (
  <Feature
    size={size}
    art={<Car className="w-[80%]" color={CORAL} />}
    title={
      <>
        {te ? PAMPHLET_TEXT.te.rides : `Rides · ${RIDES.rounds} rounds`} <span className="text-[color:var(--color-cherry)]">{inr(RIDES.price)}</span>
      </>
    }
    sub={te ? PAMPHLET_TEXT.te.ridesSub : "Car, bike or scooty"}
  />
);
// Membership is hidden on the posters and pamphlets for now: set this to true to show the "Membership available" box again.
const SHOW_MEMBERSHIP = false;

const MemberFeature = ({ size }: { size?: number }) => (
  <Feature size={size} art={<Trophy className="w-[78%]" />} title="Membership available" sub={MEMBERSHIPS.map((m) => m.name).join(" · ")} />
);

// Address on three short lines, for the wall poster footers.
const WALL_ADDRESS = ["First Floor, Sri Krishna Traders Building,", "Nethaji Rd, beside Bheema Restaurant,", "Kuppam, Andhra Pradesh 517425"];
const WALL_ADDRESS_TE = ["మొదటి అంతస్తు, శ్రీ కృష్ణ ట్రేడర్స్ బిల్డింగ్,", "నేతాజీ రోడ్, భీమా రెస్టారెంట్ పక్కన,", "కుప్పం, ఆంధ్రప్రదేశ్ 517425"];
// Footer words for the Telugu poster.
const FOOT_TE = { call: "కాల్ / వాట్సాప్", visit: "మా చిరునామా", follow: "ఫాలో అవ్వండి", open: "వారంలో 7 రోజులూ · ఉ. 10 – రా. 8" };

function FootLabel({ children, k }: { children: ReactNode; k: number }) {
  return (
    <div className="font-extrabold uppercase tracking-[0.12em] text-sun" style={{ fontSize: 15 * k, marginBottom: 6 * k }}>
      {children}
    </div>
  );
}

// Wall poster footer, divided into sections: call | visit | follow | scan.
// tall: narrow poster, website + Instagram move to a strip along the bottom.
// email: show our email under the phone number (school / group flyers).
function WallFooter({ h, k = 1, tall = false, email = false, te = false }: { h: number; k?: number; tall?: boolean; email?: boolean; te?: boolean }) {
  const divider = "border-l-2 border-white/15";
  const links = (
    <>
      <span className="flex items-center gap-2 whitespace-nowrap">🌐 {PRINT_LINKS.web}</span>
      <span className="flex items-center gap-2 whitespace-nowrap">
        <InstagramIcon size={22 * k} />
        {PRINT_LINKS.insta}
      </span>
    </>
  );
  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col bg-ink text-white" style={{ height: h }}>
      <div className="flex min-h-0 flex-1 items-center justify-between" style={{ padding: `0 ${40 * k}px` }}>
        {/* call */}
        <div className="shrink-0" style={{ paddingRight: 34 * k }}>
          <FootLabel k={k}>{te ? FOOT_TE.call : "Call / WhatsApp"}</FootLabel>
          <div className="flex items-center" style={{ gap: 10 * k }}>
            <span className="grid shrink-0 place-items-center rounded-full bg-[#25d366]" style={{ width: 50 * k, height: 50 * k }}>
              <WhatsAppIcon className="h-3/5 w-3/5" />
            </span>
            <span className="whitespace-nowrap font-display leading-none" style={{ fontSize: 42 * k }}>
              {BUSINESS.phoneDisplay}
            </span>
          </div>
          <div className="mt-2 whitespace-nowrap font-bold text-white/85" style={{ fontSize: 19 * k }}>
            🕙 {te ? FOOT_TE.open : "Open all 7 days · 10 AM – 8 PM"}
          </div>
          {email && (
            <div className="mt-1 whitespace-nowrap font-bold text-sun" style={{ fontSize: 19 * k }}>
              ✉️ {BUSINESS.email}
            </div>
          )}
        </div>
        {/* visit */}
        <div className={`shrink-0 ${divider}`} style={{ padding: `0 ${34 * k}px` }}>
          <FootLabel k={k}>{te ? FOOT_TE.visit : "Visit us"}</FootLabel>
          <div className="font-semibold leading-snug text-white/90" style={{ fontSize: 19 * k }}>
            {(te ? WALL_ADDRESS_TE : WALL_ADDRESS).map((l) => (
              <div key={l} className="whitespace-nowrap">
                {l}
              </div>
            ))}
          </div>
        </div>
        {/* follow */}
        {!tall && (
          <div className={`shrink-0 ${divider}`} style={{ padding: `0 ${34 * k}px` }}>
            <FootLabel k={k}>{te ? FOOT_TE.follow : "Follow us"}</FootLabel>
            <div className="flex flex-col font-bold text-sun" style={{ fontSize: 21 * k, gap: 6 * k }}>
              {links}
            </div>
          </div>
        )}
        {/* scan */}
        <div className={`flex shrink-0 items-center ${divider}`} style={{ paddingLeft: 30 * k, gap: 12 * k }}>
          <div className="rounded-2xl bg-white p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/qr-location.svg" alt="QR code for our location" style={{ width: 96 * k, height: 96 * k }} />
          </div>
          <div className="font-display leading-tight" style={{ fontSize: 21 * k }}>
            📍 {te ? "చిరునామా కోసం" : "Scan for"}
            <br />
            <span className="text-sun">{te ? "స్కాన్ చేయండి" : "location"}</span>
          </div>
        </div>
      </div>
      {tall && (
        <div className="flex items-center justify-center bg-white/10 font-bold text-sun" style={{ height: 48 * k, gap: 40 * k, fontSize: 21 * k }}>
          <span className="font-extrabold uppercase tracking-[0.12em] text-white/80" style={{ fontSize: 15 * k }}>
            Follow us
          </span>
          {links}
        </div>
      )}
    </div>
  );
}

// "Grand Opening · 27th December" as a wide ribbon.
function GrandOpeningRibbon({ size, te = false }: { size: number; te?: boolean }) {
  return (
    <div
      className="flex rotate-[-2deg] items-center whitespace-nowrap rounded-full bg-sun font-display leading-none text-ink shadow-xl"
      style={{ fontSize: size, gap: size * 0.4, padding: `${size * 0.4}px ${size * 0.9}px`, outline: `${size * 0.1}px dashed #ffffff`, outlineOffset: -size * 0.25 }}
    >
      <span>{te ? "🎉 ఘన ప్రారంభోత్సవం" : "🎉 Grand Opening"}</span>
      <span className="text-cherry" style={{ fontSize: size * 1.45 }}>
        {(te ? OPENING_DATE_TE : OPENING_DATE).day}
      </span>
      <span>{(te ? OPENING_DATE_TE : OPENING_DATE).month}</span>
    </div>
  );
}

// All the attractions for the wall posters ("\n" = label line break): nine, so they make a neat 3 x 3 grid.
// Bridges & tunnel goes just before "& many more", which stays last.
const WALL_ICONS = [...ICONS.slice(0, -1), { label: "Bridges &\ntunnel", Art: BridgeScene }, ICONS[ICONS.length - 1]];
// The same nine labels in Telugu, in the same order ("\n" = line break).
const WALL_ICONS_TE = ["బాల్ పూల్", "స్లైడ్‌లు", "గెంతుల ఆట", "సాండ్పిట్", "సాఫ్ట్\nక్లైంబింగ్", "ఊయల", "పంచింగ్\nబ్యాగ్", "బ్రిడ్జ్ &\nటన్నెల్", "క్యాటర్‌పిల్లర్ &\nఇంకా ఎన్నో"];

// The attraction icons in rows of `cols`; a short last row is centred.
function AttractionGrid({ size, gapX, gapY, labelSize, cols, cell, te = false }: { size: number; gapX: number; gapY: number; labelSize: number; cols: number; cell: number; te?: boolean }) {
  const icons = te ? WALL_ICONS.map((ic, i) => ({ ...ic, label: WALL_ICONS_TE[i] })) : WALL_ICONS;
  const rows: (typeof WALL_ICONS)[] = [];
  for (let i = 0; i < icons.length; i += cols) rows.push(icons.slice(i, i + cols));
  return (
    <div className="flex flex-col items-center" style={{ rowGap: gapY }}>
      {rows.map((row, r) => (
        <div key={r} className="flex items-start justify-center" style={{ columnGap: gapX }}>
          {row.map(({ label, Art }) => (
            <div key={label} className="flex flex-col items-center" style={{ width: cell }}>
              <div className="grid place-items-center overflow-hidden rounded-full border-[6px] border-white bg-white shadow-xl" style={{ width: size, height: size }}>
                <Art className="w-[125%] max-w-none" />
              </div>
              <div className="mt-1.5 whitespace-pre text-center font-display text-white" style={{ fontSize: labelSize, lineHeight: te ? 1.3 : 1.05 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Opening day (change here if the date moves).
const OPENING_DATE = { day: "27th", month: "December" };

const OPENING_DATE_TE = { day: "27", month: "డిసెంబర్" };

function OpeningDateBadge({ size, className = "", te = false }: { size: number; className?: string; te?: boolean }) {
  return (
    <div
      className={`grid rotate-[8deg] place-items-center rounded-full bg-sun text-center text-ink shadow-xl ${className}`}
      style={{ width: size, height: size, border: `${size * 0.045}px dashed #ffffff`, outline: `${size * 0.035}px solid var(--color-sun)` }}
    >
      {te ? (
        <div className="font-display" style={{ lineHeight: 1.25 }}>
          <div style={{ fontSize: size * 0.1 }}>🎉 ఘన</div>
          <div style={{ fontSize: size * 0.1 }}>ప్రారంభోత్సవం</div>
          <div className="text-cherry" style={{ fontSize: size * 0.3, lineHeight: 1 }}>
            {OPENING_DATE_TE.day}
          </div>
          <div style={{ fontSize: size * 0.11 }}>{OPENING_DATE_TE.month}</div>
        </div>
      ) : (
        <div className="font-display leading-[0.95]">
          <div style={{ fontSize: size * 0.12 }}>🎉 Grand</div>
          <div style={{ fontSize: size * 0.12 }}>Opening</div>
          <div className="text-cherry" style={{ fontSize: size * 0.3, lineHeight: 1 }}>
            {OPENING_DATE.day}
          </div>
          <div style={{ fontSize: size * 0.13 }}>{OPENING_DATE.month}</div>
        </div>
      )}
    </div>
  );
}

function InfoPill({ children, size, tight = false }: { children: ReactNode; size: number; tight?: boolean }) {
  return (
    <div className={`whitespace-nowrap rounded-full bg-white py-2.5 font-display leading-tight text-ink shadow-xl ${tight ? "px-4" : "px-6"}`} style={{ fontSize: size }}>
      {children}
    </div>
  );
}

// Party occasions, for the print posters.
function OccasionsCard({ size, te = false }: { size: number; te?: boolean }) {
  return (
    <div className="rounded-[28px] bg-white px-6 py-3 text-center shadow-xl">
      <div className="font-display leading-tight text-[color:var(--color-cherry-dark)]" style={{ fontSize: size * 1.15 }}>
        {te ? "ప్రతి వేడుకకు" : "For every celebration"}
      </div>
      <div className="mt-1 whitespace-nowrap font-bold text-ink" style={{ fontSize: size, lineHeight: te ? 1.6 : 1.375 }}>
        {te ? "🎂 పుట్టినరోజులు · 🤰 సీమంతాలు · 👶 నామకరణాలు" : "🎂 Birthdays · 🤰 Baby showers · 👶 Naming ceremonies"}
        <br />
        {te ? "👨‍👩‍👧 కుటుంబ వేడుకలు ఇంకా ఎన్నో" : <>👨‍👩‍👧 Family get-togethers &amp; more</>}
      </div>
    </div>
  );
}

const PRINT_BG = "bg-gradient-to-b from-[#0f766e] via-[#11998e] to-[#14b8a6]";

// 3 x 2 ft prices poster; te: the same poster in Telugu.
function PosterWide({ te = false }: { te?: boolean }) {
  return (
      <Frame size="posterWide" still className={`${PRINT_BG} ${te ? "lang-te" : ""}`}>
        <SunRays />
        <Bunting top={0} count={28} />

        <div className="absolute flex items-stretch justify-between" style={{ left: 30, right: 30, top: 92, bottom: 184 }}>
          {/* brand, attractions */}
          <div className="flex flex-col items-center justify-evenly" style={{ width: 465 }}>
            <div className="flex flex-col items-center">
              <KidsLogo jisi={112} />
              <div className={te ? "mt-6" : "mt-1"}>
                <LightTagline size={te ? 34 : 44} te={te} />
              </div>
            </div>
            <AttractionGrid size={te ? 104 : 118} gapX={8} gapY={te ? 20 : 12} labelSize={te ? 18 : 21} cols={3} cell={148} te={te} />
          </div>

          {/* prices and extras */}
          <div className="flex flex-col items-stretch justify-evenly" style={{ width: 465 }}>
            <div className="flex flex-col items-center">
              <div className={te ? "mb-7" : "mb-4"}>
                <GrandOpeningRibbon size={22} te={te} />
              </div>
              <div className="mb-7 rotate-[-2deg] rounded-full bg-cherry px-6 py-1.5 font-display leading-tight text-white shadow-xl" style={{ fontSize: 27 }}>
                {te ? PAMPHLET_TEXT.te.offer : "🎉 Opening offer prices"}
              </div>
              <div className="flex items-center" style={{ gap: 14 }}>
                <PriceBurst t={WEEKDAY} color="var(--color-sun)" size={215} rotate={-6} te={te} />
                <PriceBurst t={WEEKEND} color="#ffffff" size={215} rotate={5} te={te} />
              </div>
            </div>
            <div className="flex flex-col" style={{ gap: te ? 22 : 12 }}>
              <RidesFeature size={0.74} te={te} />
              {SHOW_MEMBERSHIP && <MemberFeature size={0.74} />}
              <InfoPill size={te ? 19 : 23}>{te ? PAMPHLET_TEXT.te.pills[0] : "🧸 Toys, stationery & gifts shop"}</InfoPill>
              <div className="flex" style={{ gap: te ? 14 : 10 }}>
                <div className="flex-1">
                  <InfoPill size={te ? 20 : 21} tight>
                    {te ? PAMPHLET_TEXT.te.pills[1] : "🍿 Snack corner"}
                  </InfoPill>
                </div>
                <div className="flex-1">
                  <InfoPill size={21} tight>
                    {te ? "🧦 సాక్స్ తప్పనిసరి" : "🧦 Socks compulsory"}
                  </InfoPill>
                </div>
              </div>
            </div>
          </div>

          {/* parties */}
          <div className="flex flex-col items-center justify-evenly" style={{ width: 465 }}>
            <BirthdayBurst size={290} rotate={-4} te={te} />
            <div style={{ width: 310 }}>
              <PartyScene className="h-auto w-full" accent={CORAL} transparent />
            </div>
            <OccasionsCard size={17} te={te} />
          </div>
        </div>

        <WallFooter h={150} k={0.92} te={te} />
      </Frame>
  );
}

const PRINT_BANNERS: BannerDef[] = [
  {
    id: "print-flex",
    title: "Combined · print flex banner",
    size: "flex",
    render: () => (
      <Frame size="flex" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={32} />

        <div className="absolute flex items-stretch justify-between" style={{ left: 40, right: 40, top: 96, bottom: 192 }}>
          {/* brand, attractions */}
          <div className="flex flex-col items-center justify-evenly" style={{ width: 550 }}>
            <div className="flex flex-col items-center">
              <KidsLogo jisi={108} />
              <div className="mt-1">
                <LightTagline size={42} />
              </div>
            </div>
            <AttractionGrid size={104} gapX={6} gapY={8} labelSize={20} cols={3} cell={150} />
          </div>

          {/* prices and extras */}
          <div className="flex flex-col items-stretch justify-evenly" style={{ width: 550 }}>
            <div className="flex flex-col items-center">
              <div className="mb-4">
                <GrandOpeningRibbon size={24} />
              </div>
              <div className="mb-3 rotate-[-2deg] rounded-full bg-cherry px-6 py-1.5 font-display leading-tight text-white shadow-xl" style={{ fontSize: 27 }}>
                🎉 Opening offer prices
              </div>
              <div className="flex items-center" style={{ gap: 16 }}>
                <PriceBurst t={WEEKDAY} color="var(--color-sun)" size={205} rotate={-6} />
                <PriceBurst t={WEEKEND} color="#ffffff" size={205} rotate={5} />
              </div>
            </div>
            <div className="flex flex-col" style={{ gap: 10 }}>
              <RidesFeature size={0.72} />
              {SHOW_MEMBERSHIP && <MemberFeature size={0.72} />}
              <InfoPill size={23}>🧸 Toys, stationery &amp; gifts shop</InfoPill>
              <div className="flex" style={{ gap: 10 }}>
                <div className="flex-1">
                  <InfoPill size={22} tight>
                    🍿 Snack corner
                  </InfoPill>
                </div>
                <div className="flex-1">
                  <InfoPill size={22} tight>
                    🧦 Socks compulsory
                  </InfoPill>
                </div>
              </div>
            </div>
          </div>

          {/* parties */}
          <div className="flex flex-col items-center justify-evenly" style={{ width: 550 }}>
            <BirthdayBurst size={275} rotate={-4} />
            <div style={{ width: 290 }}>
              <PartyScene className="h-auto w-full" accent={CORAL} transparent />
            </div>
            <OccasionsCard size={18} />
          </div>
        </div>

        <WallFooter h={160} k={1.00} />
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
        <OpeningDateBadge size={200} className="absolute right-8 top-[95px]" />

        <div className="absolute inset-x-0 top-[80px] flex flex-col items-center text-center">
          <KidsLogo jisi={128} />
          <div className="mt-3">
            <LightTagline size={62} />
          </div>
          <div className="mt-5">
            <AttractionGrid size={122} gapX={16} gapY={12} labelSize={24} cols={5} cell={180} />
          </div>
        </div>

        <div className="absolute inset-x-0 top-[722px] flex flex-col items-center">
          <div className="mb-4 rotate-[-2deg] rounded-full bg-cherry px-7 py-1.5 font-display text-[32px] leading-tight text-white shadow-xl">
            🎉 Opening offer prices
          </div>
          <div className="flex justify-center gap-10">
            <PriceBurst t={WEEKDAY} color="var(--color-sun)" size={262} rotate={-6} />
            <PriceBurst t={WEEKEND} color="#ffffff" size={262} rotate={5} />
          </div>
        </div>

        <div className="absolute inset-x-0 top-[1050px] flex flex-col items-center gap-2.5">
          <div className="flex justify-center gap-4">
            <RidesFeature size={0.74} />
            {SHOW_MEMBERSHIP && <MemberFeature size={0.74} />}
          </div>
          <div className="flex justify-center gap-4">
            <InfoPill size={24}>🧸 Toys, stationery &amp; gifts shop</InfoPill>
            <InfoPill size={24}>🍿 Snack corner</InfoPill>
          </div>
          <InfoPill size={24}>🧦 Socks compulsory for kids</InfoPill>
        </div>

        <div className="absolute inset-x-8 top-[1258px] flex items-center justify-between">
          <BirthdayBurst size={300} rotate={-4} />
          <div className="flex w-[620px] flex-col items-center">
            <div className="w-[290px]">
              <PartyScene className="h-auto w-full" accent={CORAL} transparent />
            </div>
            <div className="-mt-1">
              <OccasionsCard size={19} />
            </div>
          </div>
        </div>

        <WallFooter h={215} k={0.9} tall />
      </Frame>
    ),
  },
  {
    id: "print-poster-wide",
    title: "Combined · print poster, landscape",
    size: "posterWide",
    render: () => <PosterWide />,
  },
  {
    id: "print-poster-wide-te",
    title: "Combined · print poster, landscape (Telugu)",
    size: "posterWide",
    render: () => <PosterWide te />,
  },
];

/* ---------- shop signs for the building (first-floor play zone): white icon board, round-logo blade ---------- */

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

/* ---------- the common logo: kids + JiSi + PLAY ZONE (DP, T-shirt, stickers, everything) ---------- */
// page size for saving the logos as PDF (vector, prints sharp at any size)
const LOGO_PAGE = "@page { size: 1000px 1000px; margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }";

function LogoMark({ name = "text-grape", zone = "text-cherry" }: { name?: string; zone?: string }) {
  return (
    <div className="flex flex-col items-center" style={{ transform: "scale(1.1)" }}>
      <style>{LOGO_PAGE}</style>
      {/* same layout as the website logo and every board */}
      <NameLogo jisi={250} top={66} name={name} zone={zone} />
    </div>
  );
}

function LogoStars({ color }: { color: string }) {
  const at = [
    [215, 215, 46], [800, 200, 40], [190, 790, 34], [815, 800, 44],
  ];
  return (
    <>
      {at.map(([x, y, d], i) => (
        <span key={i} className="absolute" style={{ left: x - d / 2, top: y - d / 2, width: d, height: d }}>
          <Star className="h-full w-full" color={color} />
        </span>
      ))}
    </>
  );
}

// Three flat toy blocks for the name board.
function ToyCubes({ w }: { w: number }) {
  return (
    <svg viewBox="0 0 100 92" style={{ width: w }} aria-hidden>
      <rect x="2" y="48" width="44" height="42" rx="6" fill="#ec4899" />
      <rect x="52" y="48" width="44" height="42" rx="6" fill="#facc15" />
      <rect x="27" y="2" width="44" height="42" rx="6" fill="#1ab6c9" />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
      />
    </svg>
  );
}

// Thick "raised letter" look for the 3D board: stacked shadows make the extrusion, then a soft drop shadow.
const raised = (depth: number, side: string, blur = "rgb(18 53 91 / 0.3)") =>
  [...Array.from({ length: depth }, (_, i) => `0 ${i + 1}px 0 ${side}`), `0 ${depth + 8}px ${depth + 10}px ${blur}`].join(", ");

// Glossy raised letters: the extruded copy underneath, a shiny gradient copy on top.
function GlossyText({ children, size, color, light, dark, depth }: { children: ReactNode; size: number; color: string; light: string; dark: string; depth: number }) {
  return (
    <div className="relative whitespace-nowrap font-display" style={{ fontSize: size, lineHeight: 0.9 }}>
      <div style={{ color, textShadow: raised(depth, dark) }}>{children}</div>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `linear-gradient(180deg, #ffffffcc 0%, ${light} 22%, ${color} 55%, ${color} 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
      >
        {children}
      </div>
    </div>
  );
}

const CYAN = "#1ab6c9";
const PINK = "#ec1c7f";

const NAME_BOARD: BannerDef[] = [
  {
    id: "name-board",
    title: "Name board · 3D · 8 × 4 ft",
    size: "nameBoard",
    render: () => {
      // short fan of dashes either side of the name: three cyan, one pink
      const rays: [number, string][] = [
        [-38, CYAN],
        [-12, CYAN],
        [14, CYAN],
        [38, PINK],
      ];
      return (
        <Frame size="nameBoard" still className="bg-gradient-to-b from-white via-white to-[#f1fafb]">
          {[
            ["left-[50px] top-[440px] w-14", CYAN],
            ["left-[330px] top-[600px] w-12", CYAN],
            ["left-[420px] top-[40px] w-9", PINK],
            ["right-[60px] top-[60px] w-14", CYAN],
            ["right-[50px] top-[400px] w-12", PINK],
            ["right-[400px] top-[610px] w-9", PINK],
          ].map(([c, color]) => (
            <div key={c} className={`absolute ${c}`}>
              <Star className="w-full" color={color} />
            </div>
          ))}

          <div className="absolute bottom-[170px] left-[40px]">
            <ToyCubes w={120} />
          </div>
          <div className="absolute bottom-[170px] right-[30px]">
            <Car className="w-[170px] -scale-x-100" color={CYAN} />
          </div>

          {/* same layout as the logo: the sister and brother beside the raised name, feet level with the bottom of PLAY ZONE */}
          <div className="absolute inset-x-0 top-[50px] flex items-end justify-center gap-6">
            <JiSiKids hd className="mb-3" height={360} />
            <div className="flex flex-col items-center">
              <div className="relative">
                {rays.map(([a, c]) => (
                  <span
                    key={a}
                    className="absolute left-[-120px] top-[46%] h-[22px] w-[80px] rounded-full"
                    style={{ background: c, boxShadow: "0 5px 0 rgb(18 53 91 / 0.25)", transform: `translateY(-50%) rotate(${-a}deg)`, transformOrigin: "150% 50%" }}
                  />
                ))}
                {rays.map(([a, c]) => (
                  <span
                    key={`r${a}`}
                    className="absolute right-[-120px] top-[46%] h-[22px] w-[80px] rounded-full"
                    style={{ background: c, boxShadow: "0 5px 0 rgb(18 53 91 / 0.25)", transform: `translateY(-50%) rotate(${a}deg)`, transformOrigin: "-50% 50%" }}
                  />
                ))}
                <GlossyText size={340} color={CYAN} light="#7fe0ec" dark="#0e8193" depth={16}>
                  JiSi
                </GlossyText>
              </div>
              <div className="-mt-2">
                <GlossyText size={164} color={PINK} light="#ff7ab8" dark="#a3105a" depth={11}>
                  PLAY ZONE
                </GlossyText>
              </div>
            </div>
          </div>

          {/* wavy cyan strip */}
          <svg viewBox="0 0 1600 190" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[190px] w-full" aria-hidden>
            <path d="M0 50 C 200 10, 420 70, 640 44 S 1100 20, 1300 46 S 1520 60, 1600 30 V190 H0 Z" fill="#0e8193" />
            <path d="M0 62 C 200 22, 420 82, 640 56 S 1100 32, 1300 58 S 1520 72, 1600 42 V190 H0 Z" fill={CYAN} />
          </svg>
          <div className="absolute inset-x-0 bottom-[22px] flex items-center justify-center gap-10 text-white">
            <div className="flex items-center gap-6 font-display text-[66px] leading-none [text-shadow:0_4px_0_rgb(14_100_115/0.7)]">
              <span>Play</span>
              <Star className="w-11" />
              <span>Shop</span>
              <Star className="w-11" />
              <span>Celebrate</span>
            </div>
            <span className="h-[70px] w-[4px] rounded-full bg-white/80" />
            <div className="flex items-center gap-4">
              <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-white text-[#0e8193]">
                <PhoneIcon className="h-[60%] w-[60%]" />
              </span>
              <span className="font-display text-[66px] leading-none [text-shadow:0_4px_0_rgb(14_100_115/0.7)]">{BUSINESS.phoneDisplay.replace("+91 ", "")}</span>
            </div>
          </div>
        </Frame>
      );
    },
  },
];

// 10 × 4 ft wall banner in the website's look: teal sky, kids + JiSi + balloon mascot, attractions and the playground.
const WALL_BOARD: BannerDef[] = [
  {
    id: "wall-board",
    title: "Wall banner · 10 × 4 ft",
    size: "wallBoard",
    render: () => (
      <Frame size="wallBoard" still className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={40} />
        <Star className="absolute left-[60px] top-[96px] w-12" />
        <Star className="absolute left-[1000px] top-[300px] w-10" />
        <Star className="absolute left-[1050px] top-[120px] w-10" color="var(--color-cherry)" />

        {/* left: logo, tagline, attractions */}
        <div className="absolute left-[70px] top-[128px] flex w-[1000px] flex-col items-center text-center">
          <NameLogo jisi={190} shadow="[text-shadow:0_7px_0_rgb(18_53_91/0.35)]" />
          <div className="mt-5">
            <LightTagline size={60} />
          </div>
          <div className="mt-6">
            <Attractions size={100} gap={12} labelSize={22} />
          </div>
        </div>

        {/* right: what's inside */}
        <div className="absolute right-[60px] top-[78px] flex w-[800px] flex-col gap-2.5">
          <Feature size={0.94} art={<Car className="w-[90%]" color="var(--color-cherry)" />} title={<>Car, bike &amp; scooty rides</>} />
          <Feature size={0.94} art={<span className="text-[50px] leading-none">🧸</span>} title={<>Toys, stationery &amp; gifts</>} />
          <Feature size={0.94} art={<PartyCake className="w-[70%]" />} title={<>Parties &amp; celebrations</>} />
          <Feature size={0.94} art={<span className="text-[50px] leading-none">🍿</span>} title={<>Snack corner</>} />
        </div>

        {/* playground on the road */}
        <div className="absolute bottom-[136px] right-0 h-[150px] w-[900px] opacity-95">
          <HeroScene className="absolute inset-0 h-full w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-[120px] h-[16px] bg-[repeating-linear-gradient(90deg,#ffffff_0_40px,var(--color-grape)_40px_80px)] opacity-80" />
        <div className="absolute bottom-[130px] left-[1040px]">
          <Car className="w-36 -scale-x-100" color="var(--color-sun)" balloons />
        </div>
        <ContactBar text="Call or WhatsApp" place="address" insta />
      </Frame>
    ),
  },
];

const LED_BOARD: BannerDef[] = [
  {
    // square version of the standing board: same content, no empty space
    id: "led-board-3x3",
    title: "Standing LED board · 3 × 3 ft",
    size: "ledSquare",
    render: () => (
      <Frame size="ledSquare" still className="bg-white">
        <div className="absolute inset-0 flex flex-col">
          <div className="flex flex-1 flex-col items-center justify-center pt-3">
            {/* same layout as the website logo */}
            <NameLogo jisi={215} top={60} name="text-grape" zone="text-cherry" />
            <div className="mt-4">
              <Tagline size={44} />
            </div>
            <div className="mt-5 rounded-full bg-cherry px-8 py-2.5 font-display text-[40px] leading-none text-white">Open 10 AM – 8 PM</div>
          </div>
          <div className="h-[12px] bg-cherry" />
          <div className="flex h-[205px] flex-col items-center justify-center bg-grape text-white">
            <div className="font-display text-[72px] leading-none text-sun">First Floor ↑</div>
            <div className="mt-5 flex items-center gap-4">
              <span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-white text-grape">
                <PhoneIcon className="h-[58%] w-[58%]" />
              </span>
              <span className="font-display text-[64px] leading-none">{BUSINESS.phoneDisplay.replace("+91 ", "")}</span>
            </div>
          </div>
        </div>
      </Frame>
    ),
  },
];

// Round teal badge with a white line icon — one style for every contact row on the visiting card.
const BADGE_ICONS = {
  pin: <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z M12 12.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z" />,
  globe: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M3 12h18 M12 3c2.6 2.5 3.8 5.5 3.8 9s-1.2 6.5-3.8 9c-2.6-2.5-3.8-5.5-3.8-9S9.4 5.5 12 3Z" />,
  insta: <path d="M8 3.5h8a4.5 4.5 0 0 1 4.5 4.5v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5Z M12 15.6a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z M17 7h.01" />,
} as const;

function IconBadge({ icon, size }: { icon: keyof typeof BADGE_ICONS; size: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full bg-grape" style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: size * 0.56, height: size * 0.56 }} aria-hidden>
        {BADGE_ICONS[icon]}
      </svg>
    </span>
  );
}

// Visiting card, 3.5 × 2 in (front: logo on the website's teal; back: contact, address, location QR).
const VISITING_CARD: BannerDef[] = [
  {
    id: "card-front",
    title: "Visiting card · front",
    size: "card",
    render: () => (
      <Frame size="card" still className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={21} />
        <Star className="absolute left-[60px] top-[110px] w-10" />
        <Star className="absolute right-[70px] top-[130px] w-8" color="var(--color-cherry)" />
        <div className="absolute inset-x-0 top-[88px] flex flex-col items-center">
          <KidsLogo jisi={128} />
          <div className="mt-3">
            <LightTagline size={44} />
          </div>
          {/* one line so anyone knows what kind of place this is */}
          <div className="mt-3 rounded-full bg-white/90 px-6 py-1.5 font-display text-[28px] leading-none text-grape shadow-md">
            Indoor Soft Play · Parties &amp; Celebrations · Toys &amp; Gifts
          </div>
        </div>
        {/* playground along the bottom (frozen for print) */}
        <div className="absolute inset-x-0 bottom-[14px] h-[205px]">
          <HeroScene className="absolute inset-0 h-full w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[14px] bg-[repeating-linear-gradient(90deg,#ffffff_0_34px,var(--color-grape)_34px_68px)] opacity-80" />
      </Frame>
    ),
  },
  {
    id: "card-back",
    title: "Visiting card · back",
    size: "card",
    render: () => (
      <Frame size="card" still className="bg-gradient-to-b from-[var(--color-sky-soft)] via-[var(--color-lilac)] to-[var(--color-sun-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <Bunting top={0} count={21} />
        <Star className="absolute right-[110px] top-[500px] w-8" />
        <Star className="absolute right-[330px] top-[86px] w-7" color="var(--color-cherry)" />

        {/* left: name, phone, address, website */}
        <div className="absolute left-[56px] top-[96px] w-[660px]">
          <Brand scale={0.8} />
          <div className="mt-7 flex items-center gap-4">
            <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full bg-[#25d366]">
              <WhatsAppIcon className="h-[60%] w-[60%]" />
            </span>
            <span className="font-display text-[50px] leading-none text-ink">{BUSINESS.phoneDisplay}</span>
          </div>
          <div className="mt-5 flex items-start gap-4">
            <IconBadge icon="pin" size={58} />
            <div className="text-[27px] font-semibold leading-snug text-ink/85">
              <div className="font-bold text-ink">{ADDRESS[0]}</div>
              <div>{ADDRESS[1]}</div>
              <div>{ADDRESS[2]}</div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <IconBadge icon="globe" size={58} />
            <span className="text-[27px] font-bold text-grape">{PRINT_LINKS.web}</span>
          </div>
          {/* Instagram handle is a placeholder until the real account is ready (PRINT_LINKS.insta) */}
          <div className="mt-3 flex items-center gap-4">
            <IconBadge icon="insta" size={58} />
            <span className="text-[27px] font-bold text-grape">{PRINT_LINKS.insta}</span>
          </div>
        </div>

        {/* right: location QR */}
        <div className="absolute right-[56px] top-[156px] flex w-[260px] flex-col items-center">
          <div className="rounded-3xl border-4 border-grape bg-white p-3 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/qr-location.svg" alt="QR code for our location" style={{ width: 220, height: 220 }} />
          </div>
          <div className="mt-3 text-center font-display text-[30px] leading-tight text-ink">
            Scan for <span className="text-cherry">location</span>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[16px] bg-[repeating-linear-gradient(90deg,var(--color-grape)_0_34px,#ffffff_34px_68px)]" />
      </Frame>
    ),
  },
];

// Membership card, PVC card size 85.6 x 54 mm.
// Front: brand on teal. Back: write-in details, the pass, an hours tracker to tick, and the rules.
function MemberField({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-end gap-3 ${className}`}>
      <span className="shrink-0 text-[21px] font-extrabold uppercase tracking-[0.08em] text-grape">{label}</span>
      <span className="mb-1 h-0 flex-1 border-b-2 border-dashed border-ink/35" />
    </div>
  );
}

const MEMBER_RULES = [
  "Use your hours any day, Mon – Sun, 10 AM – 8 PM",
  "Show this card at the counter on every visit",
  "Unused hours expire after the valid-until date",
  "Not refundable or exchangeable for cash",
  "Socks compulsory in the play area",
  "JiSi is not responsible for a lost or damaged card",
];

const MEMBER_CARD: BannerDef[] = [
  {
    id: "member-card-front",
    title: "Membership card · front",
    size: "memberCard",
    render: () => (
      <Frame size="memberCard" still className={PRINT_BG}>
        <SunRays />
        <Bunting top={0} count={18} />
        <div className="absolute inset-x-0 top-[66px] flex flex-col items-center">
          <KidsLogo jisi={150} />
          <div className="mt-2">
            <LightTagline size={50} />
          </div>
        </div>
        {/* seven attractions (all but swings and punching bags), in one row */}
        <div className="absolute inset-x-0 top-[378px] flex justify-center gap-8">
          {WALL_ICONS.filter(({ label }) => label !== "Swings" && !label.startsWith("Punching")).map(({ label, Art }) => (
            <div key={label} className="grid h-[108px] w-[108px] place-items-center overflow-hidden rounded-full border-[5px] border-white bg-white shadow-xl">
              <Art className="w-[125%] max-w-none" />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-[38px] flex justify-center">
          <div className="rotate-[-2deg] rounded-full bg-sun px-10 py-2.5 font-display text-[42px] leading-none text-ink shadow-xl" style={{ outline: "3px dashed #ffffff", outlineOffset: -9 }}>
            ★ Membership Card ★
          </div>
        </div>
      </Frame>
    ),
  },
  {
    id: "member-card-back",
    title: "Membership card · back",
    size: "memberCard",
    render: () => (
      <Frame size="memberCard" still className="bg-[#f0fdfa]">
        {/* header */}
        <div className="absolute inset-x-0 top-0 flex h-[80px] items-center justify-between bg-grape px-11 text-white">
          <div className="font-display text-[32px] leading-none">
            <span className="text-sun">JiSi</span> Play Zone · <span className="text-white/90">Membership</span>
          </div>
          <div className="flex items-end gap-2 text-[20px] font-extrabold uppercase tracking-[0.08em] text-sun">
            Card No.
            <span className="mb-1 inline-block w-[150px] border-b-2 border-dashed border-white/60" />
          </div>
        </div>

        <div className="absolute inset-x-11 top-[110px]">
          {/* details to fill in */}
          <MemberField label="Child's name" />
          <div className="mt-7 flex gap-8">
            <MemberField label="Phone" className="flex-1" />
            <MemberField label="Valid until" className="flex-1" />
          </div>

          {/* which pass */}
          <div className="mt-7 flex items-center gap-7 text-[24px] font-bold text-ink">
            <span className="text-[19px] font-extrabold uppercase tracking-[0.08em] text-grape">Pass</span>
            {MEMBERSHIPS.map((m) => (
              <span key={m.name} className="flex items-center gap-2 whitespace-nowrap">
                <span className="inline-block h-[28px] w-[28px] rounded-md border-[3px] border-ink/60 bg-white" />
                {m.name.replace(" Pass", "")} · {m.hours} hrs
              </span>
            ))}
          </div>

          {/* hours tracker */}
          <div className="mt-7 text-[19px] font-extrabold uppercase tracking-[0.08em] text-grape">Hours used · tick one box per hour</div>
          <div className="mt-2 flex justify-between">
            {Array.from({ length: 15 }, (_, i) => (
              <div key={i} className="grid h-[66px] w-[56px] place-items-start rounded-lg border-[3px] border-grape/60 bg-white pl-1.5 pt-0.5 text-[15px] font-bold leading-none text-grape/70">
                {i + 1}
              </div>
            ))}
          </div>

          {/* rules */}
          <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-1.5 text-[19px] font-semibold leading-snug text-ink/85">
            {MEMBER_RULES.map((r) => (
              <div key={r} className="flex gap-2">
                <span className="text-cherry">•</span>
                {r}
              </div>
            ))}
          </div>
        </div>

        {/* footer */}
        <div className="absolute inset-x-0 bottom-0 flex h-[96px] flex-col items-center justify-center gap-1.5 bg-ink text-white">
          <div className="flex items-center gap-7 text-[21px] font-bold">
            <span className="flex items-center gap-2">
              <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#25d366]">
                <WhatsAppIcon className="h-[60%] w-[60%]" />
              </span>
              {BUSINESS.phoneDisplay}
            </span>
            <span className="text-sun">🌐 {PRINT_LINKS.web}</span>
            <span className="flex items-center gap-2 text-sun">
              <InstagramIcon size={24} />
              {PRINT_LINKS.insta}
            </span>
          </div>
          <div className="whitespace-nowrap text-[17px] font-semibold text-white/85">📍 {PRINT_ADDRESS.en.join(" ")}</div>
        </div>
      </Frame>
    ),
  },
];

// Bottom line of the 3D name board as ONE frame (one shape to cut): tagline · hours · phone.
// Board colours: teal #0D9488, coral #FF7A59, soft yellow #FFD166, navy #12355B, cloud white #F0FDFA.
const STRIP = { teal: "#0D9488", yellow: "#FFD166", navy: "#12355B", white: "#F0FDFA" };

function ClockIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 6.5V12l3.6 2.2" />
    </svg>
  );
}

// Text inside the strip (same for both shapes).
function StripContent() {
  return (
    <div className="flex items-center justify-center font-display" style={{ gap: 46, color: STRIP.white }}>
      <div className="flex items-center leading-none" style={{ gap: 26, fontSize: 78 }}>
        <span>Play</span>
        <Star className="w-[52px]" color={STRIP.yellow} />
        <span>Shop</span>
        <Star className="w-[52px]" color={STRIP.yellow} />
        <span>Celebrate</span>
      </div>
      <span style={{ width: 5, height: 88, borderRadius: 3, background: STRIP.white }} />
      <div className="flex items-center leading-none" style={{ gap: 18, fontSize: 78 }}>
        <ClockIcon size={70} color={STRIP.yellow} />
        <span>10 AM to 8 PM</span>
      </div>
      <span style={{ width: 5, height: 88, borderRadius: 3, background: STRIP.white }} />
      <div className="flex items-center leading-none" style={{ gap: 18, fontSize: 78 }}>
        <span style={{ color: STRIP.yellow, width: 70, height: 70 }} className="grid place-items-center">
          <PhoneIcon className="h-full w-full" />
        </span>
        <span>{BUSINESS.phoneDisplay.replace("+91 ", "")}</span>
      </div>
    </div>
  );
}

// PDF page = exactly the frame; keep background colours when printing.
const STRIP_PAGE = `@page { size: ${SIZES.strip.w}px ${SIZES.strip.h}px; margin: 0 } html, body { margin: 0; background: transparent } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`;

const BOARD_STRIP: BannerDef[] = [
  {
    // A: pill shape with a thin white ring (one piece, round ends)
    id: "board-strip",
    title: "Name board · bottom strip · pill (one frame)",
    size: "strip",
    render: () => (
      <Frame size="strip" still className="bg-transparent">
        <style>{STRIP_PAGE}</style>
        <div className="absolute inset-0 rounded-full" style={{ background: STRIP.teal }} />
        <div className="absolute inset-[12px] rounded-full" style={{ border: `5px solid ${STRIP.white}` }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <StripContent />
        </div>
      </Frame>
    ),
  },
];

// Counter cards (A5) with a big QR: Google review, Instagram and WhatsApp share this one design.
// QR images are in /public: qr-review.svg, qr-instagram.svg (www.jisiplayzone.com/instagram, which forwards to our profile), qr-whatsapp.svg (invite link of our offers group:
// https://chat.whatsapp.com/Lqow5vG3e7SDAUIzUR0fQc - resetting the link in WhatsApp breaks the printed cards).
type ScanCardProps = { title: string; badge: ReactNode; line: ReactNode; qr: string; alt: string; last: string; note: string; foot: string };

function ScanCard({ title, badge, line, qr, alt, last, note, foot }: ScanCardProps) {
  return (
    <Frame size="a5" still className="bg-gradient-to-b from-[var(--color-sky-soft)] via-[var(--color-lilac)] to-[var(--color-sun-soft)]">
      <div className="absolute inset-0 bg-confetti opacity-40" />
      {/* teal top with logo */}
      <div className="absolute inset-x-0 top-0 h-[430px] bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky)]">
        <Bunting top={0} count={20} />
        <div className="absolute inset-x-0 top-[110px] flex flex-col items-center">
          <KidsLogo jisi={130} />
          <div className="mt-4">
            <LightTagline size={44} />
          </div>
        </div>
        <svg viewBox="0 0 1080 60" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[60px] w-full" aria-hidden>
          <path d="M0 30 C 180 0, 360 60, 540 30 S 900 0, 1080 30 V60 H0 Z" fill="var(--color-sky-soft)" />
        </svg>
      </div>

      <div className="absolute inset-x-0 top-[470px] flex flex-col items-center text-center">
        <div className="font-display text-[68px] leading-none text-ink">{title}</div>
        <div className="mt-4 flex h-[64px] items-center justify-center">{badge}</div>
        <div className="mt-6 font-display text-[50px] leading-tight text-grape">
          {line}
        </div>

        <div className="mt-8 rounded-[44px] border-[8px] border-grape bg-white p-7 shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qr} alt={alt} style={{ width: 420, height: 420 }} />
        </div>

        <div className="mt-8 flex items-center gap-4 text-[30px] font-bold text-ink/80">
          <span>📷 Open camera</span>
          <span className="text-grape">→</span>
          <span>Scan</span>
          <span className="text-grape">→</span>
          <span>{last}</span>
        </div>
        <div className="mt-5 text-[30px] font-semibold text-ink/70">{note}</div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-[86px] items-center justify-center bg-grape font-display text-[34px] text-white">
        {foot}
      </div>
    </Frame>
  );
}

const SCAN_CARDS: BannerDef[] = [
  {
    id: "review-card",
    title: "Counter card · Google review · A5",
    size: "a5",
    render: () => (
      <ScanCard
        title="Had fun today?"
        badge={<span className="text-[64px] leading-none tracking-[0.12em] text-sun [text-shadow:0_3px_0_rgb(18_53_91/0.2)]">★★★★★</span>}
        line={<>Scan &amp; rate us on <span className="text-cherry">Google</span></>}
        qr="/qr-review.svg"
        alt="QR code to rate JiSi Play Zone on Google"
        last="Tap ⭐"
        note="It takes less than a minute. Thank you! 💛"
        foot="Your review helps other parents find us"
      />
    ),
  },
  {
    id: "instagram-card",
    title: "Counter card · Instagram · A5",
    size: "a5",
    render: () => (
      <ScanCard
        title="Join the fun!"
        badge={
          <span className="flex items-center gap-4 font-display text-[44px] leading-none text-ink">
            <InstagramIcon size={64} /> {PRINT_LINKS.insta}
          </span>
        }
        line={<>Scan &amp; follow us on <span className="text-cherry">Instagram</span></>}
        qr="/qr-instagram.svg"
        alt="QR code for JiSi Play Zone on Instagram"
        last="Tap Follow"
        note="See our fun moments, parties and offers 💛"
        foot="📸 Click a photo & tag us on Instagram!"
      />
    ),
  },
  {
    id: "whatsapp-card",
    title: "Counter card · WhatsApp · A5",
    size: "a5",
    render: () => (
      <ScanCard
        title="Want our best offers?"
        badge={
          <span className="flex items-center gap-4 font-display text-[44px] leading-none text-ink">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#25d366] text-white">
              <WhatsAppIcon className="h-10 w-10" />
            </span>
            {BUSINESS.phoneDisplay}
          </span>
        }
        line={<>Scan &amp; join our <span className="text-cherry">WhatsApp group</span> for offers</>}
        qr="/qr-whatsapp.svg"
        alt="QR code to join the JiSi Play Zone WhatsApp offers group"
        last="Tap Join"
        note="Be the first to hear about offers and events 💛"
        foot="Offers · Parties · Bookings · Questions"
      />
    ),
  },
];


// Wall notice (A3, also fine at A4): rules for parents, kids and school groups. Keep in step with RULES in data/site.ts.
const NOTICE = {
  must: [
    { icon: "🧦", title: "Socks compulsory", text: "For every child. Bring your own or buy at the counter." },
    { icon: "👶", title: "Diaper compulsory", text: "For kids under 3. Diapers available at the counter." },
  ],
  parents: [
    ["👀", "Stay with kids under 3 at all times"],
    ["🏖️", "Watch little ones at the sandpit"],
    ["👟", "No shoes in the play area"],
    ["🍿", "No food or drinks in the play area"],
    ["🤒", "Unwell? Please visit another day"],
    ["💍", "Remove sharp items and jewellery"],
    ["🎒", "Please look after your belongings"],
  ],
  kids: [
    ["🤝", "Be kind: no pushing or rough play"],
    ["🛝", "One at a time on the slides"],
    ["⬇️", "Slide sitting down, feet first"],
    ["🏖️", "Keep the ragi inside the sandpit"],
    ["🚫", "No ragi in mouth, nose or ears"],
    ["🧸", "Use the toys gently and share"],
    ["🙋", "Need help? Tell our staff"],
  ],
  school: [
    ["👩‍🏫", "Teachers stay with their students"],
    ["🧦", "Socks for every student"],
    ["📅", "Book your date in advance"],
    ["🚶", "Enter and leave in a line"],
  ],
};

function NoticeList({ title, color, items, cols = 1 }: { title: string; color: string; items: string[][]; cols?: 1 | 2 }) {
  return (
    <div className="min-w-0 flex-1 overflow-hidden rounded-[36px] bg-white shadow-lg">
      <div className="px-7 py-3 font-display text-[36px] leading-none text-white" style={{ background: color }}>
        {title}
      </div>
      <ul className={`grid gap-x-6 gap-y-5 px-5 py-6 ${cols === 2 ? "grid-cols-2" : ""}`}>
        {items.map(([icon, text]) => (
          <li key={text} className="flex items-center gap-3 text-[25px] font-semibold leading-tight text-ink">
            <span className="w-9 shrink-0 text-center text-[30px] leading-none">{icon}</span>
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

const NOTICES: BannerDef[] = [
  {
    id: "notice-rules",
    title: "Wall notice · rules for parents, kids and school groups · A3",
    size: "a4",
    render: () => (
      <Frame size="a4" still className="bg-gradient-to-b from-[var(--color-sky-soft)] via-[var(--color-lilac)] to-[var(--color-sun-soft)]">
        <div className="absolute inset-x-0 top-0 h-[336px] bg-gradient-to-b from-grape to-[#14b8a6]">
          <SunRays />
          <Bunting top={0} count={20} />
          <div className="absolute inset-x-0 top-[92px] flex flex-col items-center">
            <KidsLogo jisi={104} />
            <div className="mt-5 font-display text-[66px] leading-none text-white [text-shadow:0_4px_0_rgb(18_53_91/0.3)]">
              Please read before you <span className="text-sun">play!</span>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-[48px] bottom-[86px] top-[336px] flex flex-col justify-evenly">
          <div className="flex gap-6">
            {NOTICE.must.map((m) => (
              <div key={m.title} className="flex min-w-0 flex-1 items-center gap-3 rounded-[36px] border-[6px] border-cherry bg-white px-4 py-6 shadow-lg">
                <span className="w-[92px] shrink-0 text-center text-[68px] leading-none">{m.icon}</span>
                <div className="min-w-0">
                  <div className="whitespace-nowrap font-display text-[37px] leading-none text-[color:var(--color-cherry-dark)]">{m.title}</div>
                  <div className="mt-2 text-[23px] font-semibold leading-snug text-ink">{m.text}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-6">
            <NoticeList title="👨‍👩‍👧 Parents" color="var(--color-grape)" items={NOTICE.parents} />
            <NoticeList title="🧒 Kids" color="#c2410c" items={NOTICE.kids} />
          </div>
          <div className="flex">
            <NoticeList title="🚌 School groups & students" color="#12355b" items={NOTICE.school} cols={2} />
          </div>
          <div className="text-center font-display text-[34px] leading-none text-grape">Play zone for kids aged 1–12 years</div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex h-[86px] items-center justify-center bg-ink font-display text-[34px] text-white">
          Thank you for keeping every child safe 💛
        </div>
      </Frame>
    ),
  },
];

// Entrance welcome standee (2 x 4 ft board with a back stand). The kids stand on the ground at the bottom,
// so children can take photos beside them.
const WELCOME_STEPS = [
  { icon: "📝", title: "Check in", text: "at the counter", color: "var(--color-cherry)" },
  { icon: "🧦", title: "Shoes off, socks on", text: "socks are compulsory", color: "var(--color-tangerine)" },
  { icon: "🎈", title: "Play & have fun!", text: "enjoy your play time", color: "var(--color-grape)" },
];

const WELCOME: BannerDef[] = [
  {
    id: "welcome-standee",
    title: "Welcome standee for the entrance · 2 × 4 ft",
    size: "standee",
    render: () => (
      <Frame size="standee" still className="bg-gradient-to-b from-[var(--color-sky-soft)] to-[#a7ecdf]">
        <div className="absolute inset-x-0 top-0 h-[800px] bg-gradient-to-b from-grape to-[#14b8a6]">
          <SunRays />
          <Bunting top={0} count={19} />
          <svg viewBox="0 0 1000 70" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[70px] w-full" aria-hidden>
            <path d="M0 35 C 170 0, 330 70, 500 35 S 830 0, 1000 35 V70 H0 Z" fill="var(--color-sky-soft)" />
          </svg>
        </div>

        <div className="absolute inset-x-0 top-[96px] flex flex-col items-center text-center">
          <div className="font-display text-[112px] leading-none text-white [text-shadow:0_6px_0_rgb(18_53_91/0.3)]">Welcome to</div>
          <div className="mt-[78px] font-display text-[300px] leading-[0.8] text-sun [text-shadow:0_10px_0_rgb(18_53_91/0.35)]">
            <JiSiWordmark />
          </div>
          <div className="mt-[-8px] pl-[0.2em] text-[78px] font-extrabold uppercase leading-none tracking-[0.2em] text-white">Play Zone</div>
          <div className="mt-[20px]">
            <LightTagline size={54} />
          </div>
        </div>

        <div className="absolute inset-x-[70px] top-[812px] flex flex-col gap-[16px]">
          {WELCOME_STEPS.map((x, i) => (
            <div key={x.title} className="flex h-[126px] items-center gap-6 rounded-full bg-white pl-[18px] pr-10 shadow-lg">
              <div className="grid h-[102px] w-[102px] shrink-0 place-items-center rounded-full font-display text-[68px] leading-none text-white" style={{ background: x.color }}>
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="font-display text-[60px] leading-none text-ink">{x.title}</div>
                <div className="mt-1 text-[34px] font-semibold leading-none text-ink/75">{x.text}</div>
              </div>
              <div className="text-[76px] leading-none">{x.icon}</div>
            </div>
          ))}
        </div>

        <Star className="absolute left-[70px] top-[1400px] h-[64px] w-[64px]" />
        <Star className="absolute right-[64px] top-[1410px] h-[52px] w-[52px]" color="var(--color-cherry)" />
        <Star className="absolute left-[60px] top-[1640px] h-[46px] w-[46px]" color="var(--color-tangerine)" />
        <Star className="absolute right-[70px] top-[1630px] h-[60px] w-[60px]" />
        <svg viewBox="0 0 1000 330" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[270px] w-full" aria-hidden>
          <path d="M0 90 C 250 0, 420 20, 560 60 S 860 110, 1000 40 V330 H0 Z" fill="#5fd38a" />
          <path d="M0 170 C 220 110, 480 110, 640 150 S 900 190, 1000 150 V330 H0 Z" fill="var(--color-grass)" />
        </svg>
        <div className="absolute inset-x-0 bottom-[64px] flex justify-center">
          <JiSiKids hd height={550} />
        </div>
        <div className="absolute inset-x-0 top-[1262px] flex justify-center">
          <div className="flex items-center gap-4 rounded-full bg-ink px-9 py-4 font-display text-[42px] leading-none text-white shadow-lg">
            📸 Click a photo &amp; tag us <InstagramIcon size={48} /> <span className="text-sun">{PRINT_LINKS.insta}</span>
          </div>
        </div>
      </Frame>
    ),
  },
];

/* ---------- sunboards for the building (2 x 2 ft, English only): steps, parking, entrance, shoes, welcome ---------- */

// dir: degrees to turn the arrow from pointing up (90 = right, -90 = left).
function BigArrow({ size, dir }: { size: number; dir: number }) {
  return (
    <svg viewBox="0 0 400 400" width={size} height={size} style={{ transform: `rotate(${dir}deg)` }} aria-hidden>
      <path d="M200 20 L375 205 H275 V380 H125 V205 H25 Z" fill="var(--color-cherry)" stroke="var(--color-cherry)" strokeWidth="26" strokeLinejoin="round" />
    </svg>
  );
}

function ParkingSign({ size }: { size: number }) {
  return (
    <div className="grid shrink-0 place-items-center rounded-[22%] bg-[#1d4ed8] font-display leading-none text-white" style={{ width: size, height: size, fontSize: size * 0.86 }}>
      <span style={{ transform: "translateY(4%)" }}>P</span>
    </div>
  );
}

type SignProps = { art: ReactNode; title: string; sub: string; foot: string; foot2: string };

function Sign({ art, title, sub, foot, foot2 }: SignProps) {
  return (
    <Frame size="sunboard" still className={PRINT_BG}>
      <SunRays />
      <Bunting top={0} count={23} />
      <div className="absolute inset-x-0 top-[112px] flex flex-col items-center text-center">
        <KidsLogo jisi={190} />
      </div>
      <div className="absolute inset-x-[70px] top-[350px] flex h-[640px] flex-col items-center justify-evenly rounded-[60px] bg-white text-center shadow-2xl">
        <div className="flex h-[300px] items-center justify-center gap-[70px]">{art}</div>
        <div>
          <div className="whitespace-nowrap font-display leading-none text-ink" style={{ fontSize: title.length > 11 ? 150 : 160 }}>{title}</div>
          <div className="mt-[16px] whitespace-nowrap font-display text-[66px] leading-[1.1] text-grape">{sub}</div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[170px] flex-col items-center justify-center gap-4 whitespace-nowrap bg-ink text-center font-display leading-none text-white">
        <div className="text-[52px] text-sun">{foot}</div>
        <div className="text-[42px]">{foot2}</div>
      </div>
    </Frame>
  );
}

const PLACE_FOOT = { foot: "Kids play area · Party hall · Toys & gifts", foot2: "Open all 7 days · 10 AM – 8 PM" };
const PARKING_FOOT = { foot: "Please park neatly & leave space for others", foot2: `Need help? Call ${BUSINESS.phoneDisplay}` };

const SIGNS: (SignProps & { id: string })[] = [
  { id: "sign-steps", art: <BigArrow size={300} dir={90} />, title: "First Floor", sub: "Please take the steps", ...PLACE_FOOT },
  { id: "sign-entrance", art: <BigArrow size={300} dir={90} />, title: "Entrance", sub: "This way to the fun!", ...PLACE_FOOT },
  { id: "sign-parking-here", art: <ParkingSign size={290} />, title: "Parking Here", sub: "For JiSi Play Zone visitors", ...PARKING_FOOT },
  { id: "sign-parking-right", art: <><ParkingSign size={280} /><BigArrow size={280} dir={90} /></>, title: "Parking", sub: "For JiSi Play Zone visitors", ...PARKING_FOOT },
  { id: "sign-parking-left", art: <><BigArrow size={280} dir={-90} /><ParkingSign size={280} /></>, title: "Parking", sub: "For JiSi Play Zone visitors", ...PARKING_FOOT },
  { id: "sign-shoes", art: <span className="-rotate-[32deg] text-[280px] leading-none">👟</span>, title: "Shoes Here", sub: "Shoes off, socks on 🧦", foot: "Socks are compulsory in the play area", foot2: "No socks? Buy them at the counter" },
];

const SIGN_BOARDS: BannerDef[] = [
  ...SIGNS.map(({ id, ...x }): BannerDef => ({ id, title: `Sunboard · ${id.replace("sign-", "").replace("-", " ")} · 2 × 2 ft`, size: "sunboard", render: () => <Sign {...x} /> })),
  {
    id: "sign-welcome",
    title: "Sunboard · welcome · 2 × 2 ft",
    size: "sunboard",
    render: () => (
      <Frame size="sunboard" still className="bg-gradient-to-b from-grape to-[#14b8a6]">
        <SunRays />
        <Bunting top={0} count={23} />
        <div className="absolute inset-x-0 top-[78px] flex flex-col items-center text-center">
          <div className="font-display text-[108px] leading-none text-white [text-shadow:0_6px_0_rgb(18_53_91/0.3)]">Welcome to</div>
          <div className="mt-[62px] font-display text-[250px] leading-[0.8] text-sun [text-shadow:0_10px_0_rgb(18_53_91/0.35)]">
            <JiSiWordmark />
          </div>
          <div className="mt-[-4px] pl-[0.2em] text-[66px] font-extrabold uppercase leading-none tracking-[0.2em] text-white">Play Zone</div>
          <div className="mt-[18px]">
            <LightTagline size={52} />
          </div>
        </div>
        <svg viewBox="0 0 1000 330" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[110px] h-[210px] w-full" aria-hidden>
          <path d="M0 90 C 250 0, 420 20, 560 60 S 860 110, 1000 40 V330 H0 Z" fill="#5fd38a" />
          <path d="M0 170 C 220 110, 480 110, 640 150 S 900 190, 1000 150 V330 H0 Z" fill="var(--color-grass)" />
        </svg>
        <Star className="absolute left-[180px] top-[740px] h-[80px] w-[80px]" />
        <Star className="absolute right-[190px] top-[750px] h-[64px] w-[64px]" color="var(--color-cherry)" />
        <div className="absolute inset-x-0 bottom-[128px] flex justify-center">
          <JiSiKids hd height={440} />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[110px] items-center justify-center bg-ink font-display text-[62px] leading-none text-sun">Let the fun begin! 🎈</div>
      </Frame>
    ),
  },
];

/* ---------- opening announcement pieces ---------- */

// Change these two lines when the opening date and exact address are fixed.
const OPENING = { when: "Opening Soon!", where: `First Floor · ${BUSINESS.city}` };

function LightTagline({ size, te = false }: { size: number; te?: boolean }) {
  const [a, b, c] = te ? PAMPHLET_TEXT.te.tagline : PAMPHLET_TEXT.en.tagline;
  return (
    <div className="font-display leading-none [text-shadow:0_3px_0_rgb(18_53_91/0.25)]" style={{ fontSize: size }}>
      <span className="text-white">{a}</span>
      <span className="text-white/60"> · </span>
      <span className="text-cherry">{b}</span>
      <span className="text-white/60"> · </span>
      <span className="text-sun">{c}</span>
    </div>
  );
}

function OfferIcons({ tile, label }: { tile: number; label: number }) {
  const items: [string, ReactNode, ReactNode][] = [
    ["bg-white", <SlideScene key="s" className="w-[150%] max-w-none" />, <>Soft<br />Play</>],
    ["bg-cherry", <Car key="c" className="w-[78%]" color="#ffffff" />, <>Ride-on<br />Cars</>],
    ["bg-sun", <span key="t" style={{ fontSize: tile * 0.5, lineHeight: 1 }}>🧸</span>, <>Toys, Stationery<br />&amp; Gifts</>],
    ["bg-white", <PartyCake key="p" className="w-[70%]" />, <>Parties &amp;<br />Events</>],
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

// Survey for everyone (Google Form). QR in /public/qr-survey.svg points to https://forms.gle/jiejcRve7CuJjSju5
function SurveyQr({ qr, text = qr * 0.24 }: { qr: number; text?: number }) {
  return (
    <div className="flex items-center rounded-3xl bg-white text-left shadow-xl" style={{ gap: qr * 0.14, padding: qr * 0.1 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/qr-survey.svg" alt="QR code for our survey" style={{ width: qr, height: qr }} />
      <div className="font-display leading-[1.05] text-ink" style={{ fontSize: text, paddingRight: text * 0.5 }}>
        <span className="text-cherry">Tell us what</span>
        <br />
        you&apos;d love!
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
// insta: placeholder handle — change here when the real Instagram account is ready (pamphlets + visiting card use it).
const PRINT_LINKS = { web: "www.jisiplayzone.com", insta: "@jisiplayzone" };

// Full address for the print footers (Telugu side of the pamphlet in Telugu).
const PRINT_ADDRESS = {
  en: ["First Floor, Sri Krishna Traders Building, Nethaji Rd,", "beside Bheema Restaurant, Kuppam, Andhra Pradesh 517425"],
  te: ["మొదటి అంతస్తు, శ్రీ కృష్ణ ట్రేడర్స్ బిల్డింగ్, నేతాజీ రోడ్,", "భీమా రెస్టారెంట్ పక్కన, కుప్పం, ఆంధ్రప్రదేశ్ 517425"],
};

// QR opens our Google Maps location (the phone + WhatsApp icon is already on the left).
// te: Telugu text for the Telugu side of the pamphlet.
function PamphletFooter({ h = 236, te = false }: { h?: number; te?: boolean }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-6 bg-ink px-12 text-white" style={{ height: h }}>
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#25d366]">
            <WhatsAppIcon className="h-10 w-10" />
          </span>
          <span className="font-display text-[50px] leading-none">{BUSINESS.phoneDisplay}</span>
        </div>
        <div className="mt-2 flex gap-2 font-semibold text-white/85" style={{ fontSize: te ? 21 : 22, lineHeight: te ? 1.45 : 1.3 }}>
          <span>📍</span>
          <span>
            {PRINT_ADDRESS[te ? "te" : "en"].map((l) => (
              <span key={l} className="block whitespace-nowrap">
                {l}
              </span>
            ))}
          </span>
        </div>
        <div className="mt-1.5 flex gap-6 text-[24px] font-bold text-sun">
          <span>🌐 {PRINT_LINKS.web}</span>
          <span className="flex items-center gap-2">
            <InstagramIcon size={26} />
            {PRINT_LINKS.insta}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <div className="rounded-2xl bg-white p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr-location.svg" alt="QR code for our location" style={{ width: 124, height: 124 }} />
        </div>
        <div className="font-display text-[24px] leading-tight text-white">
          {te ? "చిరునామా కోసం" : "Scan for"}
          <br />
          <span className="text-sun">{te ? "స్కాన్ చేయండి" : "location"}</span>
        </div>
      </div>
    </div>
  );
}

// A school group: five kids side by side cheering, for the group price strip on the school trip flyer.
function GroupKids({ height }: { height: number }) {
  const SKIN = "#f3c19b";
  const kids: { x: number; s: number; shirt: string; hair: string; girl?: boolean }[] = [
    { x: 26, s: 0.86, shirt: "var(--color-sky)", hair: "#3b2416", girl: true },
    { x: 66, s: 0.94, shirt: "var(--color-sun)", hair: "#12355b" },
    { x: 110, s: 1, shirt: "#ffffff", hair: "#5b3a1e", girl: true },
    { x: 154, s: 0.94, shirt: "var(--color-brand-bright)", hair: "#12355b" },
    { x: 194, s: 0.86, shirt: "var(--color-sun)", hair: "#3b2416", girl: true },
  ];
  return (
    <svg viewBox="0 0 220 130" style={{ height, width: "auto" }} className="shrink-0" aria-hidden>
      {kids.map(({ x, s, shirt, hair, girl }, i) => (
        <g key={i} transform={`translate(${x} 128) scale(${s})`}>
          {/* legs */}
          <path d="M-7 -30 L-8 -4 M7 -30 L8 -4" stroke="#12355b" strokeWidth="7" strokeLinecap="round" />
          {/* arms up */}
          <path d={i % 2 ? "M-12 -60 L-22 -84 M12 -60 L22 -84" : "M-12 -60 L-24 -78 M12 -60 L24 -78"} stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
          {/* body */}
          <path d={girl ? "M-14 -66 Q0 -72 14 -66 L19 -28 L-19 -28 Z" : "M-14 -66 Q0 -72 14 -66 L14 -28 L-14 -28 Z"} fill={shirt} stroke="#12355b" strokeOpacity=".15" strokeWidth="1.5" />
          {/* head */}
          <circle cx="0" cy="-84" r="15" fill={SKIN} />
          <path d="M-15 -86 Q-14 -104 0 -103 Q14 -104 15 -86 Q8 -96 0 -95 Q-8 -96 -15 -86 Z" fill={hair} />
          {girl && <circle cx="-15" cy="-90" r="5" fill={hair} />}
          {girl && <circle cx="15" cy="-90" r="5" fill={hair} />}
          <circle cx="-5" cy="-84" r="1.8" fill="#12355b" />
          <circle cx="5" cy="-84" r="1.8" fill="#12355b" />
          <path d="M-6 -77 Q0 -71 6 -77 Z" fill="#12355b" />
          <circle cx="-9" cy="-78" r="2.6" fill="#ff7a59" opacity=".35" />
          <circle cx="9" cy="-78" r="2.6" fill="#ff7a59" opacity=".35" />
        </g>
      ))}
    </svg>
  );
}

// Parents pamphlet text: front in English, back the same design in Telugu.
const PAMPHLET_TEXT = {
  en: {
    tagline: ["Play", "Shop", "Celebrate"],
    icons: ["Ball pool", "Slides", "Trampoline", "Sandpit", "Soft climbing", "Swings", "Punching\nbags", "Caterpillar\n& many more"],
    offer: "🎉 Opening offer prices",
    days: [WEEKDAY.days, WEEKEND.days],
    perHour: "per child / hour",
    rides: `Rides · ${RIDES.rounds} rounds`,
    ridesSub: "Car, bike or scooty",
    member: "Membership available",
    memberSub: MEMBERSHIPS.map((m) => m.name).join(" · "),
    pills: ["🧸 Toys, stationery & gifts shop", "🍿 Snack corner"],
    open: ["Open all 7 days · 10 AM – 8 PM · 🧦 Socks compulsory"],
    party: "Party hall + decoration",
    partySub: "Birthdays · Baby showers · Naming ceremonies · Family get-togethers & more",
    tc: TC,
  },
  te: {
    tagline: ["ఆటలు", "షాపింగ్", "సంబరాలు"],
    icons: ["బాల్ పూల్", "స్లైడ్‌లు", "గెంతుల ఆట", "సాండ్పిట్", "సాఫ్ట్ క్లైంబింగ్", "ఊయల", "పంచింగ్ బ్యాగ్", "క్యాటర్‌పిల్లర్ & ఇంకా ఎన్నో"],
    offer: "🎉 ప్రారంభోత్సవ ప్రత్యేక ఆఫర్లు",
    days: ["సోమ – శుక్ర", "శని, ఆదివారాలు"],
    perHour: "ఒక్కో పిల్లవాడికి / గంటకు",
    rides: `రైడ్స్ – ${RIDES.rounds} రౌండ్లు`,
    ridesSub: "కారు, బైక్ లేదా స్కూటీ",
    member: "మెంబర్‌షిప్ అందుబాటులో ఉంది",
    memberSub: "స్టార్టర్ పాస్ · ఫన్ పాస్ · సూపర్ పాస్",
    pills: ["🧸 బొమ్మలు, స్టేషనరీ & బహుమతుల దుకాణం", "🍿 స్నాక్ కార్నర్"],
    open: ["వారంలో 7 రోజులూ తెరిచి ఉంటాము · ఉ. 10 – రా. 8", "🧦 ఆట స్థలంలోకి ప్రవేశించడానికి సాక్స్ తప్పనిసరి"],
    party: "పార్టీ హాల్ + అలంకరణ",
    partySub: "పుట్టినరోజులు · సీమంతాలు · నామకరణాలు · కుటుంబ వేడుకలు ఇంకా ఎన్నో",
    tc: "*షరతులు వర్తిస్తాయి",
  },
};

function PamphletSide({ lang }: { lang: "en" | "te" }) {
  const t = PAMPHLET_TEXT[lang];
  const te = lang === "te";
  const k = 230 / 320;
  const burst = (i: 0 | 1, color: string, rotate: number) => (
    <Burst size={230} color={color} rotate={rotate}>
      <div className="font-bold uppercase text-ink" style={{ fontSize: 30 * k, lineHeight: te ? 1.5 : undefined }}>
        {t.days[i]}
      </div>
      <div className="font-display text-ink" style={{ fontSize: 112 * k, lineHeight: 0.95 }}>
        {inr((i ? WEEKEND : WEEKDAY).price)}
      </div>
      <div className="whitespace-nowrap font-bold text-ink/80" style={{ fontSize: (te ? 21 : 24) * k, lineHeight: te ? 1.6 : undefined }}>
        {t.perHour}
      </div>
    </Burst>
  );
  return (
    <Frame size="a5" still className={`${PRINT_BG} ${te ? "lang-te" : ""}`}>
      <SunRays />
      <Bunting top={0} count={20} />
      <Cloud className="absolute left-4 top-[250px] w-32 opacity-80" color="#ffffff" />
      <OpeningDateBadge size={210} te={te} className="absolute right-7 top-[100px]" />
      <div className="absolute inset-x-0 top-[98px] flex flex-col items-center text-center text-white">
        <KidsLogo jisi={172} />
        <div className={`${te ? "mt-5" : "mt-2"} font-display leading-none [text-shadow:0_3px_0_rgb(18_53_91/0.25)]`} style={{ fontSize: te ? 50 : 54 }}>
          <span className="text-white">{t.tagline[0]}</span>
          <span className="text-white/60"> · </span>
          <span className="text-cherry">{t.tagline[1]}</span>
          <span className="text-white/60"> · </span>
          <span className="text-sun">{t.tagline[2]}</span>
        </div>
        {/* 8 attractions in 2 rows of 4 */}
        <div className={`${te ? "mt-5" : "mt-7"} grid grid-cols-4`} style={{ columnGap: 30, rowGap: te ? 6 : 8 }}>
          {ICONS.map(({ label, Art }, i) => (
            <div key={label} className="flex w-[160px] flex-col items-center">
              <div className="grid h-[102px] w-[102px] place-items-center overflow-hidden rounded-full border-[6px] border-white bg-white shadow-xl">
                <Art className="w-[125%] max-w-none" />
              </div>
              <div className={`mt-2 font-display text-white ${te ? "w-[160px] text-center leading-[1.2]" : "whitespace-pre text-center leading-none"}`} style={{ fontSize: te ? 22 : 24 }}>
                {t.icons[i]}
              </div>
            </div>
          ))}
        </div>
        <div className={`${te ? "mt-6" : "mt-7"} rotate-[-2deg] rounded-full bg-sun px-8 py-2 font-display text-[36px] leading-tight text-ink shadow-xl`}>
          {t.offer}
        </div>
        <div className={`${te ? "mt-5" : "mt-6"} flex items-center gap-5`}>
          {burst(0, "var(--color-sun)", -6)}
          {burst(1, "#ffffff", 5)}
          <div className="flex flex-col gap-3 text-left">
            <Feature
              size={0.72}
              art={<Car className="w-[80%]" color={CORAL} />}
              title={
                <>
                  {t.rides} <span className="text-[color:var(--color-cherry)]">{inr(RIDES.price)}</span>
                </>
              }
              sub={t.ridesSub}
            />
            {SHOW_MEMBERSHIP && <Feature size={0.72} art={<Trophy className="w-[78%]" />} title={t.member} sub={t.memberSub} />}
            {t.pills.map((p) => (
              <div key={p} className="whitespace-nowrap rounded-full bg-white px-6 py-3 font-display leading-tight text-ink shadow-xl" style={{ fontSize: te ? 23 : 26 }}>
                {p}
              </div>
            ))}
          </div>
        </div>
        <div className={`${te ? "mt-5" : "mt-6"} text-[26px] font-bold leading-snug`}>
          {t.open.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
        <div className={`${te ? "mt-5" : "mt-7"} flex rotate-[-2deg] items-center gap-4 rounded-[40px] bg-cherry px-9 py-3 shadow-xl`}>
          <span className="text-[50px] leading-none">🎉</span>
          <span className="text-left">
            <span className="block font-display text-[42px] text-white" style={{ lineHeight: te ? 1.3 : 1 }}>
              {t.party} <span className="text-sun">{inr(BASIC.price)}*</span>
            </span>
            <span className="block font-bold text-white/90" style={{ fontSize: te ? 20 : 21, lineHeight: te ? 1.5 : 1.25, marginTop: te ? 2 : 4 }}>
              {t.partySub}
            </span>
          </span>
        </div>
        <div className="mt-2 text-[20px] font-semibold text-ink/60">{t.tc}</div>
      </div>
      <PamphletFooter te={te} />
    </Frame>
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
    title: "Pamphlet for parents · A5 front (English)",
    size: "a5",
    render: () => <PamphletSide lang="en" />,
  },
  {
    id: "pamphlet-parents-back",
    title: "Pamphlet for parents · A5 back (Telugu)",
    size: "a5",
    render: () => <PamphletSide lang="te" />,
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
            <KidsLogo jisi={124} />
          </div>
          <div className="absolute inset-x-12 top-[262px] text-white">
            <div className="font-display text-[80px] leading-none [text-shadow:0_4px_0_rgb(18_53_91/0.3)]">School &amp; Group Trips</div>
          </div>
        </div>

        <div className="absolute inset-x-12 top-[392px]">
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

          <div className="mt-4 grid grid-cols-2 gap-6">
            <div>
              <div className="font-display text-[40px] leading-none text-grape">What the trip includes</div>
              <ul className="mt-2 space-y-1 text-[24px] font-semibold text-ink">
                <li>✅ 1 hour of supervised play</li>
                <li>✅ Ball pool, slides, trampoline</li>
                <li>✅ Sandpit, soft climbing, spiral slide</li>
                {/* Role play is not open yet: put this line back when it is. */}
                {/* <li>✅ Role play kitchen &amp; hospital</li> */}
                <li>✅ Swings, bridges &amp; tunnel</li>
                <li>✅ Seating for teachers by the play area</li>
              </ul>
            </div>
            <div>
              <div className="font-display text-[40px] leading-none text-grape">Good to know</div>
              <ul className="mt-2 space-y-1 text-[24px] font-semibold text-ink">
                <li>🕚 Weekday mornings, 11 am – 3 pm</li>
                <li>👧 Groups of 20–40 children</li>
                <li>📅 Book your date in advance</li>
                <li>🧦 Socks compulsory for children</li>
                <li>👶 Under-3s with a diaper and an adult</li>
              </ul>
            </div>
          </div>

          {/* mt-[37px]: same space above the price card as below it */}
          <div className="mt-[37px] flex items-center justify-between gap-6 rounded-[40px] bg-cherry px-10 py-3 text-white shadow-xl">
            <div className="min-w-0">
              <div className="font-display text-[50px] leading-none">Special group price</div>
              <div className="mt-2 text-[26px] font-semibold">Call or WhatsApp us for a quote and to book a date.</div>
            </div>
            <GroupKids height={118} />
          </div>
        </div>
        <WallFooter h={228} k={0.9} tall email />
      </Frame>
    ),
  },
];

/* ---------- the banners ---------- */

export const BANNERS: BannerDef[] = [
  {
    // photo spot: kids stand between the wings
    id: "sticker-wings",
    title: "Wall sticker · balloon wings",
    size: "stickerWings",
    render: () => (
      <Frame size="stickerWings" still className="bg-transparent">
        <style>{`html,body{background:transparent!important} @page { size: ${SIZES.stickerWings.w}px ${SIZES.stickerWings.h}px; margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`}</style>
        <WingsSticker />
      </Frame>
    ),
  },
  {
    // goes on the floor in front of the wings
    id: "sticker-floor",
    title: "Floor sticker · Stand here & fly",
    size: "stickerFloor",
    render: () => (
      <Frame size="stickerFloor" still className="bg-transparent">
        <style>{`html,body{background:transparent!important} @page { size: ${SIZES.stickerFloor.w}px ${SIZES.stickerFloor.h}px; margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`}</style>
        <FloorSticker />
      </Frame>
    ),
  },
  {
    // photo frame: middle is cut out, kids stand inside it
    id: "sticker-frame",
    title: "Wall sticker · My Happy Day photo frame",
    size: "stickerFrame",
    render: () => (
      <Frame size="stickerFrame" still className="bg-transparent">
        <style>{`html,body{background:transparent!important} @page { size: ${SIZES.stickerFrame.w}px ${SIZES.stickerFrame.h}px; margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`}</style>
        <PhotoFrameSticker />
      </Frame>
    ),
  },
  {
    // true scale: 1 ft = 200 px; stick the bottom edge on the floor
    id: "sticker-height",
    title: "Wall sticker · giraffe height chart",
    size: "stickerHeight",
    render: () => (
      <Frame size="stickerHeight" still className="bg-transparent">
        <style>{`html,body{background:transparent!important} @page { size: ${SIZES.stickerHeight.w}px ${SIZES.stickerHeight.h}px; margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact }`}</style>
        <HeightChartSticker />
      </Frame>
    ),
  },
  {
    // WhatsApp / Instagram / Google profile picture: the apps crop it to a circle, so everything sits inside the middle circle
    id: "logo-round",
    title: "Logo · round (profile picture)",
    size: "logo",
    render: () => (
      <Frame size="logo" still className="bg-grape">
        <div className="absolute inset-[46px] rounded-full border-[10px] border-white/25" />
        <LogoStars color="var(--color-sun)" />
        <div className="absolute inset-0 flex items-center justify-center pb-4">
          <LogoMark name="text-white" zone="text-sun" />
        </div>
      </Frame>
    ),
  },
  {
    // full colour, transparent background: T-shirts (light colours), stickers, bags, cups
    id: "logo-color",
    title: "Logo · full colour (transparent)",
    size: "logo",
    render: () => (
      <Frame size="logo" still className="bg-transparent">
        {/* page background off, so the saved PNG is see-through */}
        <style>{"html,body{background:transparent!important}"}</style>
        <div className="absolute inset-0 flex items-center justify-center pb-4">
          <LogoMark />
        </div>
      </Frame>
    ),
  },
  {
    // T-shirt back, teal shirt: big logo + Play · Shop · Celebrate (no phone number)
    id: "logo-back-teal",
    title: "T-shirt back · teal shirt (transparent)",
    size: "logo",
    render: () => (
      <Frame size="logo" still className="bg-transparent">
        <style>{"html,body{background:transparent!important}"}</style>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-24">
          <LogoMark name="text-white" zone="text-sun" />
          <PlayShopCelebrate className="text-[84px] [text-shadow:none]" />
        </div>
      </Frame>
    ),
  },
  {
    // T-shirt back, white / light shirt
    id: "logo-back-color",
    title: "T-shirt back · white shirt (transparent)",
    size: "logo",
    render: () => (
      <Frame size="logo" still className="bg-transparent">
        <style>{"html,body{background:transparent!important}"}</style>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-24">
          <LogoMark />
          <Tagline size={84} />
        </div>
      </Frame>
    ),
  },
  {
    // for dark T-shirts / teal backgrounds: white name, yellow PLAY ZONE (transparent background)
    id: "logo-white",
    title: "Logo · for dark colours (transparent)",
    size: "logo",
    render: () => (
      <Frame size="logo" still className="bg-transparent">
        {/* page background off, so the saved PNG is see-through */}
        <style>{"html,body{background:transparent!important}"}</style>
        <div className="absolute inset-0 flex items-center justify-center pb-4">
          <LogoMark name="text-white" zone="text-sun" />
        </div>
      </Frame>
    ),
  },
  ...PAMPHLETS,
  ...PRINT_BANNERS,
  ...SCAN_CARDS,
  ...NOTICES,
  ...WELCOME,
  ...SIGN_BOARDS,
  ...BOARD_STRIP,
  ...VISITING_CARD,
  ...MEMBER_CARD,
  ...LED_BOARD,
  ...WALL_BOARD,
  ...NAME_BOARD,
  ...SHOP_LABELS,
  {
    id: "opening-flex",
    title: "Opening Soon · print flex banner",
    size: "flex",
    render: () => (
      <Frame size="flex" still className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={32} />
        <Cloud className="absolute left-[40px] top-[470px] w-40 opacity-80" color="#ffffff" />
        <Cloud className="absolute left-[1000px] top-[90px] w-36 opacity-70" color="#ffffff" />
        <Star className="absolute left-[1060px] top-[520px] w-12" />
        <Star className="absolute left-[80px] top-[120px] w-10" />

        {/* left: name, tagline, headline, city */}
        <div className="absolute left-[60px] top-[80px] flex w-[1000px] flex-col items-center text-center text-white">
          <KidsLogo jisi={150} hideName />
          <div className="mt-3">
            <LightTagline size={56} />
          </div>
          <h1 className="mt-3 font-display text-[150px] leading-[0.9] [text-shadow:0_6px_24px_rgb(15_118_110/0.55)]">{OPENING.when}</h1>
          <div className="mt-5">
            <CityPill size={50} />
          </div>
        </div>

        {/* right: what's coming + survey */}
        <div className="absolute right-[40px] top-[180px] flex w-[680px] flex-col items-center gap-5">
          <OfferIcons tile={128} label={30} />
          <SurveyQr qr={240} text={46} />
        </div>

        <div className="absolute inset-x-0 bottom-[120px] h-[16px] bg-[repeating-linear-gradient(90deg,#ffffff_0_40px,var(--color-grape)_40px_80px)] opacity-80" />
        <div className="absolute bottom-[130px] left-[60px]">
          <Car className="w-40 -scale-x-100" color="var(--color-cherry)" balloons />
        </div>
        <div className="absolute bottom-[130px] left-[560px]">
          <Car className="w-32" color="var(--color-sun)" />
        </div>
        <ContactBar text="WhatsApp for opening offers" place="none" />
      </Frame>
    ),
  },
  {
    id: "opening-poster",
    title: "Opening Soon · print poster",
    size: "poster",
    render: () => (
      <Frame size="poster" still className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={22} />
        <Cloud className="absolute left-6 top-[470px] w-40 opacity-80" color="#ffffff" />
        <Cloud className="absolute right-6 top-[640px] w-36 opacity-70" color="#ffffff" />
        <Star className="absolute left-16 top-[760px] w-12" />
        <Star className="absolute right-20 top-[860px] w-10" />

        <div className="relative flex flex-col items-center pt-[140px] text-center text-white">
          <KidsLogo jisi={180} hideName />
          <div className="mt-5">
            <LightTagline size={64} />
          </div>
          <h1 className="mt-5 font-display text-[150px] leading-[0.9] [text-shadow:0_6px_24px_rgb(15_118_110/0.55)]">{OPENING.when}</h1>
          <div className="mt-8">
            <CityPill size={56} />
          </div>
          <div className="mt-10">
            <OfferIcons tile={180} label={40} />
          </div>
          <div className="mt-8">
            <SurveyQr qr={300} text={54} />
          </div>
        </div>

        {/* playground fills the space above the road (frozen for print) */}
        <div className="absolute inset-x-0 bottom-[136px] h-[230px]">
          <HeroScene className="absolute inset-0 h-full w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-[120px] h-[16px] bg-[repeating-linear-gradient(90deg,#ffffff_0_40px,var(--color-grape)_40px_80px)] opacity-80" />
        <ContactBar text="WhatsApp for opening offers" place="none" />
      </Frame>
    ),
  },
  {
    id: "opening-poster-wide",
    title: "Opening Soon · print poster, landscape",
    size: "posterWide",
    render: () => (
      <Frame size="posterWide" still className="bg-gradient-to-b from-grape via-[var(--color-sky)] to-[var(--color-sky-soft)]">
        <div className="absolute inset-0 bg-confetti opacity-50" />
        <Bunting top={0} count={28} />
        <Cloud className="absolute left-[1240px] top-[540px] w-28 opacity-80" color="#ffffff" />
        <Star className="absolute left-[60px] top-[110px] w-10" />
        <Star className="absolute left-[900px] top-[560px] w-9" />

        {/* left: name, tagline, headline, city */}
        <div className="absolute left-[40px] top-[120px] flex w-[860px] flex-col items-center text-center text-white">
          <KidsLogo jisi={130} hideName />
          <div className="mt-3">
            <LightTagline size={50} />
          </div>
          <h1 className="mt-4 whitespace-nowrap font-display text-[116px] leading-[0.9] [text-shadow:0_6px_24px_rgb(15_118_110/0.55)]">{OPENING.when}</h1>
          <div className="mt-6">
            <CityPill size={46} />
          </div>
        </div>

        {/* right: what's coming + survey */}
        <div className="absolute right-[30px] top-[110px] flex w-[580px] flex-col items-center gap-6">
          <OfferIcons tile={118} label={27} />
          <SurveyQr qr={225} text={42} />
        </div>

        {/* playground on the road (frozen for print) */}
        <div className="absolute bottom-[136px] left-[300px] right-0 h-[220px]">
          <HeroScene className="absolute inset-0 h-full w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-[120px] h-[16px] bg-[repeating-linear-gradient(90deg,#ffffff_0_40px,var(--color-grape)_40px_80px)] opacity-80" />
        <div className="absolute bottom-[130px] left-[60px]">
          <Car className="w-36 -scale-x-100" color="var(--color-cherry)" balloons />
        </div>
        <ContactBar text="WhatsApp for opening offers" place="none" />
      </Frame>
    ),
  },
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
        <div className="relative flex flex-col items-center pt-[124px] text-center text-white">
          <KidsLogo jisi={156} hideName />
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
        <ContactBar text="WhatsApp for opening offers" place="none" />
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
        <div className="relative z-10 flex flex-col items-center pt-[160px] text-center text-white">
          <KidsLogo jisi={176} hideName />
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
        <ContactBar text="WhatsApp for opening offers" place="none" />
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
    title: `Party at ${inr(BASIC.price)} · Instagram post`,
    size: "post",
    render: () => (
      <Frame size="post" className="bg-pink-soft">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <Bunting top={0} count={20} />
        <div className="relative flex px-12 pt-20">
          <div className="w-[560px]">
            <Brand scale={0.85} />
            <div className="mt-6 inline-block rotate-[-3deg] rounded-full bg-grape px-6 py-2 font-display text-[34px] text-white">
              🎉 Parties &amp; celebrations
            </div>
            <h1 className="mt-4 font-display text-[78px] leading-[0.95] text-ink">Celebrate any occasion at just</h1>
            <div className="font-display text-[176px] leading-[0.85] text-cherry-dark">
              {inr(BASIC.price)}
              <sup className="text-[74px]">*</sup>
            </div>
            <div className="mt-1 text-[22px] font-semibold text-ink/60">{TC}</div>
          </div>
          <PartyScene className="-mr-6 mt-10 w-[480px] flex-1" accent="var(--color-grape)" />
        </div>
        <div className="relative mx-12 mt-4 rounded-[44px] bg-white px-10 py-6 shadow-xl">
          <BirthdayList />
        </div>
        <p className="relative mt-4 text-center text-[26px] font-bold text-ink/80">
          🏰 Full play area booking also available · Add-ons: cake, snacks, return gifts & more
        </p>
        <ContactBar text="Book your date & time slot" />
      </Frame>
    ),
  },
  {
    id: "birthday-story",
    title: `Party at ${inr(BASIC.price)} · WhatsApp status / Instagram story`,
    size: "story",
    render: () => (
      <Frame size="story" className="bg-pink-soft">
        <div className="absolute inset-0 bg-confetti opacity-40" />
        <Bunting top={0} count={20} />
        <Mascot className="absolute left-10 top-[720px] w-24" color="var(--color-sun)" />
        <Mascot className="absolute right-10 top-[640px] w-20" color="var(--color-grape)" />
        <div className="relative flex flex-col items-center pt-32 text-center">
          <Brand scale={1.2} />
          <div className="mt-10 rotate-[-3deg] rounded-full bg-grape px-10 py-3 font-display text-[48px] text-white">🎉 Parties &amp; celebrations</div>
          <h1 className="mt-6 font-display text-[100px] leading-[0.95] text-ink">
            Celebrate any
            <br />
            occasion at just
          </h1>
          <div className="font-display text-[260px] leading-[0.85] text-cherry-dark">
            {inr(BASIC.price)}
            <sup className="text-[110px]">*</sup>
          </div>
          <div className="mt-2 text-[30px] font-semibold text-ink/60">{TC}</div>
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
              <div className="text-[28px] font-bold uppercase text-ink/70">🎉 Parties &amp; celebrations at just</div>
              <div className="font-display text-[100px] leading-none text-cherry-dark">
                {inr(BASIC.price)}
                <sup className="text-[44px]">*</sup>
              </div>
              <div className="text-[22px] font-semibold text-ink/60">{TC}</div>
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
