// Painting for the 15 x 10 ft rolling shutter (100 px = 1 ft), and the painter's guide sheet (A3) with a 1 ft grid.
// Flat colours and big letters only: small details get lost on the shutter's ridges.
// The lowest foot has no text, because the handle and locks are there.
import { WhatsAppIcon } from "./ui";
import { JiSiWordmark } from "./Wordmark";

const FLAGS = ["#ffd166", "#ff7a59", "#2dd4bf", "#fb923c", "#ffffff"];
const COLORS: [string, string, string][] = [
  ["Teal", "#0f766e", "background"],
  ["Light teal", "#14b8a6", "hill"],
  ["Navy blue", "#12355b", "band, outlines"],
  ["Yellow", "#ffd166", "name, ring, stars"],
  ["Coral", "#ff7a59", "dress, balloons"],
  ["Mint", "#2dd4bf", "flags"],
  ["Orange", "#fb923c", "flags"],
  ["White", "#ffffff", "letters, clouds"],
  ["Skin", "#fccfa6", "face, hands"],
  ["Brown", "#7a3b1e", "hair"],
];

function star(x: number, y: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.48 : r;
    return `${(x + d * Math.cos(a)).toFixed(1)},${(y + d * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

const cloud = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

type Text = { phone: string; hours: string };

// Flags, clouds and stars behind everything else.
function Sky({ clouds, stars }: { clouds: string[]; stars: [number, number, number][] }) {
  return (
    <>
      {Array.from({ length: 15 }, (_, i) => (
        <polygon key={i} points={`${i * 100 + 6},0 ${i * 100 + 94},0 ${i * 100 + 50},96`} fill={FLAGS[i % 5]} />
      ))}
      {clouds.map((t) => (
        <path key={t} transform={t} d="M26 74 C-6 74 -6 34 26 32 C32 -2 78 -8 94 18 C122 2 152 22 146 48 C170 52 168 74 146 74 Z" fill="#fff" />
      ))}
      {stars.map(([x, y, r]) => (
        <polygon key={x} points={star(x, y, r)} fill="#ffd166" stroke="#ffd166" strokeWidth="7" strokeLinejoin="round" />
      ))}
    </>
  );
}

function Tagline({ size }: { size: number }) {
  return (
    <div className="whitespace-nowrap font-display leading-none" style={{ fontSize: size }}>
      <span className="text-white">Play</span>
      <span className="text-white"> · </span>
      <span className="text-cherry">Shop</span>
      <span className="text-white"> · </span>
      <span className="text-sun">Celebrate</span>
    </div>
  );
}

function ContactBand({ phone, hours }: Text) {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[192px] bg-ink">
      <div className="absolute inset-x-[50px] top-[10px] flex h-[96px] items-center justify-between whitespace-nowrap font-display leading-none text-white">
        <div className="flex items-center gap-[20px] text-[78px]">
          <span className="grid h-[84px] w-[84px] place-items-center rounded-full bg-[#25d366]">
            <WhatsAppIcon className="h-[54px] w-[54px]" />
          </span>
          {phone}
        </div>
        <div className="text-[46px] text-sun">{hours}</div>
      </div>
    </div>
  );
}

const ART = "absolute inset-0 h-full w-full";
const BOARD = "relative h-[1000px] w-[1500px] overflow-hidden bg-grape font-sans";

// Toy block: x, top, size, face and edge colour.
const BLOCKS: [number, number, number, string, string][] = [
  [84, 588, 270, "#ff7a59", "#ffd166"],
  [1122, 588, 270, "#ffd166", "#ff7a59"],
];

// Round logo in the middle, a kid sitting on a toy block on each side.
export function ShutterDesign(props: Text) {
  return (
    <div className={BOARD}>
      <svg viewBox="0 0 1500 1000" className={ART} aria-hidden>
        <Sky clouds={[cloud(40, 140, 0.9), cloud(1322, 140, 0.9)]} stars={[[290, 170, 26], [400, 236, 20], [1100, 236, 20], [1210, 170, 26], [408, 640, 22], [1092, 640, 22]]} />
        <path d="M0 740 Q230 690 400 808 L0 808 Z M1500 740 Q1270 690 1100 808 L1500 808 Z" fill="#14b8a6" />
        {BLOCKS.map(([x, y, d, face, edge]) => (
          <g key={x}>
            <rect x={x} y={y} width={d} height={d} rx="26" fill={edge} />
            <rect x={x + 24} y={y + 24} width={d - 48} height={d - 48} rx="14" fill={face} />
          </g>
        ))}
        <circle cx="750" cy="408" r="318" fill="#ffd166" />
        <circle cx="750" cy="408" r="288" fill="#fff" />
      </svg>
      <ContactBand {...props} />
      <div className="absolute left-[450px] top-[304px] flex w-[600px] flex-col items-center leading-none">
        <div className="font-display text-[300px] leading-[0.8] text-grape">
          <JiSiWordmark />
        </div>
        <div className="mt-[4px] pl-[0.14em] text-[62px] font-extrabold uppercase tracking-[0.14em] text-cherry">Play Zone</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sit-girl.webp" alt="" className="absolute left-[72px] top-[236px] h-[530px] max-w-none" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sit-boy.webp" alt="" className="absolute right-[72px] top-[236px] h-[530px] max-w-none" />
      <div className="absolute inset-x-0 top-[736px] flex justify-center">
        <Tagline size={66} />
      </div>
    </div>
  );
}

export function ShutterGuide(props: Text) {
  const k = 0.92;
  const [L, T] = [104, 128];
  return (
    <div className="relative h-[1123px] w-[1587px] bg-white font-sans text-ink">
      <div className="absolute inset-x-0 top-[22px] text-center font-display text-[36px] leading-none">JiSi Play Zone shutter · 15 ft wide × 10 ft high</div>
      <div className="absolute inset-x-0 top-[66px] text-center text-[20px] font-semibold">Each square = 1 ft × 1 ft. Mark the same squares on the shutter with chalk, then copy one square at a time.</div>
      <div className="absolute" style={{ left: L, top: T, width: 1500 * k, height: 1000 * k }}>
        <div style={{ transform: `scale(${k})`, transformOrigin: "top left" }}>
          <ShutterDesign {...props} />
        </div>
      </div>
      <svg viewBox="0 0 1587 1123" className="absolute inset-0 h-full w-full" aria-hidden>
        {Array.from({ length: 16 }, (_, i) => (
          <g key={`c${i}`}>
            <line x1={L + i * 100 * k} x2={L + i * 100 * k} y1={T} y2={T + 1000 * k} stroke="#000" strokeWidth="3" opacity="0.35" />
            <line x1={L + i * 100 * k} x2={L + i * 100 * k} y1={T} y2={T + 1000 * k} stroke="#fff" strokeWidth="1.4" />
            {i < 15 && <text x={L + (i + 0.5) * 100 * k} y={T - 9} textAnchor="middle" fontSize="20" fontWeight="700" fill="#12355b">{i + 1}</text>}
          </g>
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <g key={`r${i}`}>
            <line y1={T + i * 100 * k} y2={T + i * 100 * k} x1={L} x2={L + 1500 * k} stroke="#000" strokeWidth="3" opacity="0.35" />
            <line y1={T + i * 100 * k} y2={T + i * 100 * k} x1={L} x2={L + 1500 * k} stroke="#fff" strokeWidth="1.4" />
            {i < 10 && <text x={L - 22} y={T + (i + 0.5) * 100 * k + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill="#12355b">{"ABCDEFGHIJ"[i]}</text>}
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-[40px] bottom-[14px] flex justify-between">
        {COLORS.map(([name, hex, use]) => (
          <div key={name} className="flex items-center gap-[6px] leading-tight">
            <span className="h-[36px] w-[36px] shrink-0 rounded-[8px] border-2 border-ink" style={{ background: hex }} />
            <span className="whitespace-nowrap text-[12px] font-semibold">
              <b className="text-[14px]">{name}</b> {hex}
              <br />
              {use}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
