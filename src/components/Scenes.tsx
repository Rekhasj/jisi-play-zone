// More original cartoon scenes for JiSi Play Zone (attractions, gallery, birthday, top banner).
import { SlideScene, TrampolineScene } from "./Illustrations";

const INK = "var(--color-ink)";
const SKIN = "#f3c19b";
const COLORS = ["var(--color-brand-bright)", "var(--color-sun)", "var(--color-cherry)", "#ffffff", "var(--color-sky)", "var(--color-sun)", "var(--color-cherry)"];

/** Kid popping out of a ball pit, balls flying. */
export function BallPitScene({ className = "" }: { className?: string }) {
  const balls: [number, number][] = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 10; col++) balls.push([38 + col * 16 + (row % 2) * 8, 98 + row * 11]);
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M12 72 Q8 20 74 14 Q146 4 194 26 Q220 50 206 96 Q190 134 112 134 Q24 134 12 72 Z" fill="#fff1d6" />
      <g className="animate-bob">
        <circle cx="110" cy="70" r="13" fill={SKIN} />
        <path d="M97 66 Q110 48 123 66 Z" fill={INK} />
        <circle cx="105" cy="70" r="1.8" fill={INK} />
        <circle cx="115" cy="70" r="1.8" fill={INK} />
        <path d="M104 76 Q110 81 116 76" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M98 84 L84 64 M122 84 L136 64" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
        <path d="M100 86 L120 86 L118 96 L102 96 Z" fill="var(--color-cherry)" />
      </g>
      <g className="animate-float">
        <circle cx="70" cy="44" r="7" fill="var(--color-sky)" />
        <circle cx="150" cy="38" r="7" fill="var(--color-sun)" />
        <circle cx="166" cy="62" r="6" fill="var(--color-cherry)" />
        <circle cx="56" cy="66" r="6" fill="#34c78a" />
      </g>
      {balls.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="8" fill={COLORS[(i * 3) % COLORS.length]} />
      ))}
      <rect x="24" y="96" width="172" height="34" rx="16" fill="none" stroke="var(--color-grape)" strokeWidth="8" />
    </svg>
  );
}

/** Kid climbing a padded wall next to a rope net. */
export function ClimbScene({ className = "" }: { className?: string }) {
  const holds = [[70, 40], [96, 30], [84, 62], [116, 52], [72, 86], [104, 84], [128, 74], [92, 104], [122, 102]];
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M14 74 Q8 22 72 14 Q150 4 196 30 Q220 54 204 98 Q186 136 110 134 Q22 134 14 74 Z" fill="#e7faf2" />
      <rect x="56" y="16" width="92" height="104" rx="10" fill="var(--color-grape)" />
      <path d="M56 50 L148 30 M56 90 L148 66" stroke="var(--color-sky)" strokeWidth="10" />
      {holds.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="6" ry="4.5" fill={COLORS[i % COLORS.length]} />
      ))}
      <path d="M156 24 L196 40 M156 50 L196 64 M156 76 L196 88 M164 22 L164 118 M180 30 L180 118" stroke="#fbbf24" strokeWidth="3" />
      <g className="animate-bob">
        <circle cx="100" cy="50" r="9" fill={SKIN} />
        <path d="M91 48 Q100 36 109 48 Z" fill="#a16207" />
        <path d="M100 60 L100 80" stroke="var(--color-sky)" strokeWidth="11" strokeLinecap="round" />
        <path d="M96 62 L84 44 M104 62 L114 50" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
        <path d="M97 82 L88 96 M103 82 L110 98" stroke="var(--color-cherry)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <rect x="40" y="118" width="140" height="12" rx="6" fill="var(--color-sky)" />
    </svg>
  );
}

/** Party (any celebration): bunting, banner, balloons, cake and gifts. `accent` tints table, banner and balloons. */
export function PartyScene({
  className = "",
  accent = "var(--color-grape)",
  fit = "meet",
  transparent = false,
}: {
  className?: string;
  accent?: string;
  fit?: "slice" | "meet";
  transparent?: boolean; // no pink background (for printed banners)
}) {
  const balloons: [number, number, string][] = [
    [24, 72, "var(--color-sun)"], [38, 52, accent], [34, 92, "var(--color-sky)"],
    [196, 72, "var(--color-cherry)"], [182, 52, "#34c78a"], [186, 92, accent],
  ];
  return (
    <svg viewBox="0 0 220 160" className={className} preserveAspectRatio={`xMidYMid ${fit}`} aria-hidden>
      {!transparent && <rect width="220" height="160" fill="var(--color-pink-soft)" />}
      <path d="M0 18 Q110 44 220 18" stroke="var(--color-sky-soft)" strokeWidth="2" fill="none" />
      {[14, 38, 62, 86, 110, 134, 158, 182, 206].map((x, i) => {
        // the string: from (0,18) to (220,18), sagging to 31 in the middle
        const sag = (px: number) => 18 + 52 * (px / 220) * (1 - px / 220);
        const yl = sag(x - 9), yr = sag(x + 9), yt = (yl + yr) / 2 + 14;
        return <path key={x} d={`M${x - 9} ${yl} L${x + 9} ${yr} L${x} ${yt} Z`} fill={COLORS[i % COLORS.length]} />;
      })}
      <rect x="54" y="44" width="112" height="20" rx="10" fill={accent} />
      <text x="110" y="57.8" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="system-ui" letterSpacing="0.5">
        LET&apos;S CELEBRATE
      </text>
      {balloons.map(([x, y, c], i) => (
        <g key={i} className={i % 2 ? "animate-float" : "animate-bob"}>
          <path d={`M${x} ${y + 13} Q${x + 4} ${y + 30} ${x} ${y + 46}`} stroke="var(--color-brand-100)" strokeWidth="1.2" fill="none" />
          <ellipse cx={x} cy={y} rx="11" ry="13" fill={c} />
          <ellipse cx={x - 4} cy={y - 4} rx="3" ry="4" fill="#fff" opacity=".45" />
        </g>
      ))}
      <rect x="40" y="122" width="140" height="10" rx="4" fill={accent} />
      <path d="M44 132 L52 158 M176 132 L168 158" stroke={accent} strokeWidth="6" strokeLinecap="round" />
      <rect x="86" y="96" width="48" height="26" rx="6" fill="var(--color-coral-light)" />
      <path d="M86 102 Q92 108 98 102 Q104 108 110 102 Q116 108 122 102 Q128 108 134 102 L134 100 Q134 96 128 96 L92 96 Q86 96 86 100 Z" fill="#fff" />
      <rect x="108" y="82" width="4" height="14" rx="2" fill="var(--color-sky)" />
      <path d="M110 72 Q114 78 110 82 Q106 78 110 72 Z" fill="#ffb703" className="animate-pulse" />
      <rect x="54" y="104" width="22" height="18" rx="3" fill="var(--color-sky)" />
      <rect x="63" y="104" width="4" height="18" fill="var(--color-sun)" />
      <rect x="146" y="100" width="24" height="22" rx="3" fill="#34c78a" />
      <rect x="156" y="100" width="4" height="22" fill="var(--color-cherry)" />
    </svg>
  );
}

/** Indoor soft-play panorama for the bottom of the top banner: net frame, padded beams, foam mats. */
export function HeroScene({ className = "" }: { className?: string }) {
  const pit: [number, number][] = [];
  for (let i = 0; i < 15; i++) pit.push([470 + i * 12, 338 + (i % 2) * 7]);
  const mats = ["var(--color-brand-bright)", "#ffffff"];
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <pattern id="net" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0 V22 M0 0 H22" stroke="#ffffff" strokeOpacity=".45" strokeWidth="1.6" fill="none" />
        </pattern>
      </defs>

      {/* hanging lights */}
      {[150, 330, 1110, 1290].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 0 V${60 + (i % 2) * 24}`} stroke="var(--color-brand-100)" strokeWidth="2" />
          <path d={`M${x - 22} ${78 + (i % 2) * 24} Q${x} ${50 + (i % 2) * 24} ${x + 22} ${78 + (i % 2) * 24} Z`} fill="var(--color-sun)" />
          <ellipse cx={x} cy={84 + (i % 2) * 24} rx="16" ry="8" fill="#fff7c2" className="animate-pulse" />
        </g>
      ))}

      {/* rainbow wall decal */}
      {["var(--color-cherry)", "var(--color-sun)", "#ffffff", "var(--color-sky)", "var(--color-brand-bright)"].map((c, i) => (
        <path key={c} d={`M${60 + i * 12} 300 A ${110 - i * 12} ${110 - i * 12} 0 0 1 ${280 - i * 12} 300`} stroke={c} strokeWidth="11" fill="none" opacity=".85" />
      ))}

      {/* padded wall base */}
      <rect x="0" y="318" width="1440" height="44" fill="var(--color-grape-dark)" />
      {Array.from({ length: 24 }).map((_, i) => (
        <rect key={i} x={i * 60 + 4} y="322" width="52" height="36" rx="10" fill="var(--color-sky)" />
      ))}

      {/* foam mat floor */}
      {Array.from({ length: 24 }).map((_, i) => (
        <g key={i}>
          <rect x={i * 60} y="362" width="60" height="30" fill={mats[i % mats.length]} />
          <rect x={i * 60} y="392" width="60" height="28" fill={mats[(i + 1) % mats.length]} />
        </g>
      ))}

      {/* trampoline (left) */}
      <path d="M190 360 L180 390 M310 360 L320 390" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="250" cy="356" rx="74" ry="15" fill="var(--color-sky)" />
      <ellipse cx="250" cy="354" rx="62" ry="9" fill="var(--color-ink)" />
      <g className="animate-float">
        <circle cx="250" cy="262" r="12" fill={SKIN} />
        <path d="M238 258 Q250 242 262 258 Z" fill={INK} />
        <path d="M250 276 L250 300" stroke="var(--color-cherry)" strokeWidth="13" strokeLinecap="round" />
        <path d="M245 278 L230 262 M255 278 L270 262" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
        <path d="M246 304 L240 322 M254 304 L262 320" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* ---- soft-play frame with safety net ---- */}
      <rect x="440" y="96" width="680" height="266" fill="url(#net)" />
      <rect x="440" y="96" width="680" height="266" fill="#ffffff" opacity=".08" />
      {/* posts */}
      {[440, 610, 780, 950, 1106].map((x) => (
        <rect key={x} x={x - 7} y="88" width="16" height="274" rx="8" fill="var(--color-brand-bright)" />
      ))}
      {/* padded top beam + mid deck */}
      <rect x="426" y="80" width="708" height="20" rx="10" fill="var(--color-sun)" />
      <rect x="600" y="204" width="370" height="18" rx="9" fill="var(--color-sun)" />

      {/* ball pit */}
      <rect x="452" y="318" width="210" height="44" rx="12" fill="var(--color-sky-soft)" />
      {pit.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="10" fill={COLORS[i % COLORS.length]} />
      ))}

      {/* wave slide into the ball pit */}
      <path d="M612 214 C560 222 584 314 520 330" stroke="var(--color-cherry)" strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M612 202 C556 212 578 302 516 318" stroke="var(--color-coral-light)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <g className="animate-bob">
        <circle cx="574" cy="252" r="11" fill={SKIN} />
        <path d="M563 248 Q574 232 585 248 Z" fill="#a16207" />
        <path d="M570 264 L558 280" stroke="#34c78a" strokeWidth="11" strokeLinecap="round" />
        <path d="M568 264 L552 252 M578 264 L592 250" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* soft steps up to the deck */}
      {[["var(--color-sky)", 690, 300, 62], ["var(--color-sun)", 740, 262, 100], ["#34c78a", 790, 222, 140]].map(([c, x, y, h]) => (
        <rect key={String(c)} x={Number(x)} y={Number(y)} width="52" height={Number(h)} rx="8" fill={String(c)} />
      ))}

      {/* kid waving on the deck */}
      <g className="animate-bob">
        <circle cx="880" cy="176" r="12" fill={SKIN} />
        <path d="M868 172 Q880 156 892 172 Z" fill={INK} />
        <path d="M880 190 L880 204" stroke="var(--color-sky)" strokeWidth="12" strokeLinecap="round" />
        <path d="M886 190 L902 170 M874 190 L862 198" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* tunnel slide out of the frame */}
      <path d="M960 214 C1060 214 1012 330 1110 344" stroke="var(--color-sun)" strokeWidth="34" fill="none" strokeLinecap="round" />
      <path d="M960 214 C1060 214 1012 330 1110 344" stroke="var(--color-sun-dark)" strokeWidth="34" fill="none" strokeDasharray="9 18" />

      {/* climbing wall (right) */}
      <rect x="1190" y="150" width="150" height="168" rx="14" fill="var(--color-sky)" />
      {[[1215, 180], [1260, 170], [1305, 190], [1230, 220], [1285, 230], [1320, 255], [1215, 265], [1260, 290]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="7" fill={COLORS[(i + 2) % COLORS.length]} />
      ))}
      <g className="animate-bob">
        <circle cx="1268" cy="212" r="10" fill={SKIN} />
        <path d="M1258 208 Q1268 194 1278 208 Z" fill="#a16207" />
        <path d="M1268 224 L1268 246" stroke="var(--color-cherry)" strokeWidth="11" strokeLinecap="round" />
        <path d="M1263 226 L1250 206 M1273 226 L1286 214" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* party balloons tied to the frame */}
      <g className="animate-float">
        <path d="M440 96 Q420 60 400 40 M440 96 Q440 56 444 30 M440 96 Q462 62 484 44" stroke="var(--color-sky-soft)" strokeWidth="2" fill="none" />
        <ellipse cx="400" cy="30" rx="16" ry="19" fill="var(--color-cherry)" />
        <ellipse cx="444" cy="18" rx="16" ry="19" fill="var(--color-sun)" />
        <ellipse cx="486" cy="34" rx="16" ry="19" fill="var(--color-sky)" />
      </g>
    </svg>
  );
}

/** Kid building a sandcastle in the sandpit. */
export function SandpitScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M12 72 Q8 20 74 14 Q146 4 194 26 Q220 50 206 96 Q190 134 112 134 Q24 134 12 72 Z" fill="#fff6dc" />
      <rect x="22" y="82" width="176" height="46" rx="12" fill="#f59e0b" />
      <rect x="30" y="88" width="160" height="34" rx="9" fill="#fde68a" />
      {[[44, 100], [70, 112], [150, 98], [176, 110], [100, 116]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#f59e0b" opacity=".6" />
      ))}
      {/* sandcastle */}
      <path d="M118 104 V80 H124 V74 H130 V80 H136 V74 H142 V80 H148 V74 H154 V80 H160 V104 Z" fill="#fbbf24" />
      <rect x="133" y="90" width="12" height="14" rx="6" fill="#d97706" />
      <path d="M139 74 V60" stroke={INK} strokeWidth="2" />
      <path d="M139 60 L152 64 L139 68 Z" fill="var(--color-cherry)" className="animate-pulse" />
      {/* bucket and spade */}
      <path d="M170 92 L190 92 L186 112 L174 112 Z" fill="var(--color-sky)" />
      <path d="M170 92 Q180 80 190 92" stroke="var(--color-ink)" strokeWidth="2" fill="none" />
      <path d="M48 110 L64 86" stroke="var(--color-cherry)" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="66" cy="83" rx="6" ry="4" fill="var(--color-cherry)" transform="rotate(-55 66 83)" />
      {/* kid */}
      <g className="animate-bob">
        <circle cx="90" cy="60" r="12" fill={SKIN} />
        <path d="M78 58 Q90 42 102 58 Z" fill={INK} />
        <circle cx="86" cy="61" r="1.6" fill={INK} />
        <circle cx="94" cy="61" r="1.6" fill={INK} />
        <path d="M86 66 Q90 69 94 66" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M80 76 Q90 70 100 76 L100 96 L80 96 Z" fill="#34c78a" />
        <path d="M98 80 L114 90" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Kid whooshing out of a twisty tunnel slide. */
export function TunnelSlideScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M14 74 Q8 22 72 14 Q150 4 196 30 Q220 54 204 98 Q186 136 110 134 Q22 134 14 74 Z" fill="#e7faf2" />
      {/* tower */}
      <rect x="22" y="24" width="50" height="104" rx="8" fill="var(--color-grape)" />
      <rect x="18" y="20" width="58" height="10" rx="5" fill="var(--color-sun)" />
      {[44, 64, 84, 104].map((y) => (
        <rect key={y} x="30" y={y} width="34" height="5" rx="2.5" fill="var(--color-brand-200)" />
      ))}
      {/* twisty tunnel */}
      <path d="M70 40 C130 34 150 60 112 74 C74 88 96 116 168 112" stroke="#34c78a" strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M70 40 C130 34 150 60 112 74 C74 88 96 116 168 112" stroke="#1f9e6a" strokeWidth="26" fill="none" strokeDasharray="7 13" />
      {/* exit + kid */}
      <ellipse cx="172" cy="112" rx="10" ry="14" fill="var(--color-ink)" />
      <g className="animate-bob">
        <circle cx="186" cy="104" r="10" fill={SKIN} />
        <path d="M176 100 Q186 86 196 100 Z" fill="#a16207" />
        <path d="M184 116 L196 96 M190 116 L204 104" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
        <path d="M200 84 l6 -4 M202 92 l8 0" stroke="#34c78a" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <rect x="140" y="124" width="70" height="8" rx="4" fill="var(--color-sky)" />
    </svg>
  );
}

/** Kid jumping into a pit of soft foam cubes. */
export function FoamPitScene({ className = "" }: { className?: string }) {
  const cubes: [number, number, number, string][] = [
    [38, 100, -12, "var(--color-sun)"], [58, 108, 8, "var(--color-cherry)"], [80, 100, 20, "var(--color-brand-bright)"],
    [102, 110, -6, "#ffffff"], [124, 100, 14, "var(--color-sun)"], [146, 108, -18, "var(--color-sky)"],
    [168, 100, 6, "var(--color-cherry)"], [48, 88, 24, "var(--color-sky)"], [112, 90, -20, "var(--color-cherry)"],
    [156, 88, 10, "#ffffff"], [92, 86, 4, "var(--color-sun)"],
  ];
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M12 72 Q8 20 74 14 Q146 4 194 26 Q220 50 206 96 Q190 134 112 134 Q24 134 12 72 Z" fill="#fff1ec" />
      <rect x="22" y="80" width="176" height="48" rx="12" fill="var(--color-grape)" />
      <rect x="30" y="84" width="160" height="40" rx="9" fill="var(--color-brand-100)" />
      {cubes.map(([x, y, r, c], i) => (
        <rect key={i} x={x - 9} y={y - 9} width="18" height="18" rx="4" fill={c} stroke="#0f766e" strokeOpacity=".25" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {/* kid mid-jump, arms up */}
      <g className="animate-bob">
        <circle cx="110" cy="34" r="11" fill={SKIN} />
        <path d="M99 32 Q110 18 121 32 Z" fill={INK} />
        <circle cx="106" cy="35" r="1.5" fill={INK} />
        <circle cx="114" cy="35" r="1.5" fill={INK} />
        <path d="M106 40 Q110 43 114 40" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M101 48 Q110 44 119 48 L119 66 L101 66 Z" fill="var(--color-cherry)" />
        <path d="M101 50 L92 36 M119 50 L128 36" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
        <path d="M105 66 L102 76 M115 66 L118 76" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M84 30 l-8 -4 M86 42 l-9 0 M136 30 l8 -4 M134 42 l9 0" stroke="var(--color-sun)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Kid crossing a rope suspension bridge between two towers, tunnel below. */
export function BridgeScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M14 74 Q8 22 72 14 Q150 4 196 30 Q220 54 204 98 Q186 136 110 134 Q22 134 14 74 Z" fill="#e7faf2" />
      {/* towers */}
      <rect x="18" y="34" width="34" height="94" rx="6" fill="var(--color-grape)" />
      <rect x="168" y="34" width="34" height="94" rx="6" fill="var(--color-grape)" />
      <rect x="14" y="30" width="42" height="8" rx="4" fill="var(--color-sun)" />
      <rect x="164" y="30" width="42" height="8" rx="4" fill="var(--color-sun)" />
      {/* bridge: planks hanging on ropes */}
      <path d="M52 62 Q110 86 168 62" stroke="var(--color-cherry)" strokeWidth="3" fill="none" />
      <path d="M52 40 Q110 64 168 40" stroke="var(--color-cherry)" strokeWidth="3" fill="none" />
      {[64, 76, 88, 100, 112, 124, 136, 148, 158].map((x) => {
        const y = 62 + 24 * (1 - ((x - 110) / 58) ** 2) * 0.82;
        return (
          <g key={x}>
            <path d={`M${x} ${y - 22} L${x} ${y}`} stroke="var(--color-cherry)" strokeWidth="1.5" opacity=".7" />
            <rect x={x - 5} y={y - 2} width="10" height="5" rx="1.5" fill="var(--color-sun-dark)" />
          </g>
        );
      })}
      {/* kid walking on the bridge */}
      <g className="animate-bob">
        <circle cx="104" cy="50" r="9" fill={SKIN} />
        <path d="M95 48 Q104 37 113 48 Z" fill="#a16207" />
        <circle cx="101" cy="51" r="1.3" fill={INK} />
        <circle cx="107" cy="51" r="1.3" fill={INK} />
        <path d="M97 61 Q104 57 111 61 L111 74 L97 74 Z" fill="var(--color-sky)" />
        <path d="M97 63 L90 54 M111 63 L118 54" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* tunnel below */}
      <rect x="52" y="104" width="116" height="24" rx="12" fill="#34c78a" />
      <path d="M52 116 H168" stroke="#1f9e6a" strokeWidth="24" strokeDasharray="6 12" opacity=".5" />
      <ellipse cx="166" cy="116" rx="6" ry="11" fill={INK} />
    </svg>
  );
}

/** Kid on a swing next to a hanging punching bag. */
// bag={false}: two kids on swings, no punching bag (used where punching bags has its own icon).
export function SwingScene({ className = "", bag = true }: { className?: string; bag?: boolean }) {
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M12 72 Q8 20 74 14 Q146 4 194 26 Q220 50 206 96 Q190 134 112 134 Q24 134 12 72 Z" fill="#fff6dc" />
      {/* frame */}
      <rect x="20" y="20" width="180" height="9" rx="4.5" fill="var(--color-grape)" />
      <rect x="22" y="24" width="9" height="106" rx="4" fill="var(--color-grape)" />
      <rect x="189" y="24" width="9" height="106" rx="4" fill="var(--color-grape)" />
      {/* swing with kid */}
      <g className="animate-wiggle" style={{ transformOrigin: "80px 28px" }}>
        <path d="M66 28 L60 92 M94 28 L100 92" stroke={INK} strokeWidth="2" />
        <rect x="54" y="90" width="52" height="7" rx="3.5" fill="var(--color-cherry)" />
        <circle cx="80" cy="60" r="10" fill={SKIN} />
        <path d="M70 58 Q80 46 90 58 Z" fill={INK} />
        <circle cx="77" cy="61" r="1.4" fill={INK} />
        <circle cx="83" cy="61" r="1.4" fill={INK} />
        <path d="M77 66 Q80 68 83 66" stroke={INK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M71 72 Q80 68 89 72 L89 90 L71 90 Z" fill="var(--color-sun)" />
        <path d="M71 76 L64 70 M89 76 L96 70" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M74 96 L68 112 M86 96 L92 112" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {bag ? (
        <>
          {/* punching bag */}
          <path d="M152 29 V46" stroke={INK} strokeWidth="2.5" />
          <rect x="138" y="44" width="28" height="58" rx="13" fill="var(--color-cherry)" />
          <rect x="138" y="58" width="28" height="6" fill="var(--color-cherry-dark)" opacity=".6" />
          <rect x="138" y="82" width="28" height="6" fill="var(--color-cherry-dark)" opacity=".6" />
          <path d="M126 66 l-8 -2 M126 76 l-9 2" stroke="var(--color-sun-dark)" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        /* second swing with a girl, swinging the other way */
        <g className="animate-wiggle" style={{ transformOrigin: "146px 28px", animationDirection: "reverse" }}>
          <path d="M132 28 L126 92 M160 28 L166 92" stroke={INK} strokeWidth="2" />
          <rect x="120" y="90" width="52" height="7" rx="3.5" fill="var(--color-sky)" />
          <circle cx="146" cy="60" r="10" fill={SKIN} />
          <path d="M136 58 Q146 46 156 58 Z" fill="#7c4a21" />
          <circle cx="135" cy="57" r="3.5" fill="#7c4a21" />
          <circle cx="157" cy="57" r="3.5" fill="#7c4a21" />
          <circle cx="143" cy="61" r="1.4" fill={INK} />
          <circle cx="149" cy="61" r="1.4" fill={INK} />
          <path d="M143 66 Q146 68 149 66" stroke={INK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M137 72 Q146 68 155 72 L158 90 L134 90 Z" fill="var(--color-cherry)" />
          <path d="M137 76 L130 70 M155 76 L162 70" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M140 96 L134 112 M152 96 L158 112" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      <rect x="30" y="124" width="160" height="8" rx="4" fill="var(--color-brand-100)" />
    </svg>
  );
}

/** Swings without the punching bag, since punching bags has its own cartoon. */
export function SwingsOnlyScene({ className = "" }: { className?: string }) {
  return <SwingScene className={className} bag={false} />;
}

/** Punching bags: a kid in boxing gloves punching a hanging bag, with a second bag beside it. */
export function PunchingBagScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M12 72 Q8 20 74 14 Q146 4 194 26 Q220 50 206 96 Q190 134 112 134 Q24 134 12 72 Z" fill="#fff1ec" />
      <rect x="24" y="18" width="172" height="9" rx="4.5" fill="var(--color-grape)" />
      <rect x="186" y="22" width="9" height="108" rx="4" fill="var(--color-grape)" />
      <g className="animate-wiggle" style={{ transformOrigin: "138px 26px" }}>
        <path d="M138 26 V40" stroke={INK} strokeWidth="2.5" />
        <rect x="120" y="38" width="36" height="72" rx="17" fill="var(--color-cherry)" />
        <rect x="120" y="54" width="36" height="7" fill="var(--color-cherry-dark)" opacity=".6" />
        <rect x="120" y="86" width="36" height="7" fill="var(--color-cherry-dark)" opacity=".6" />
        <ellipse cx="130" cy="50" rx="4" ry="8" fill="#fff" opacity=".35" />
      </g>
      <path d="M172 26 V44" stroke={INK} strokeWidth="2" />
      <rect x="164" y="42" width="16" height="36" rx="8" fill="var(--color-sky)" />
      <rect x="164" y="54" width="16" height="4" fill="var(--color-grape)" opacity=".35" />
      <path d="M112 62 l-8 -4 M110 72 h-10 M112 82 l-8 4" stroke="var(--color-sun-dark)" strokeWidth="3" strokeLinecap="round" />
      <g className="animate-bob">
        <circle cx="66" cy="56" r="12" fill={SKIN} />
        <path d="M54 53 Q66 38 78 53 Z" fill={INK} />
        <rect x="54" y="48" width="24" height="4" rx="2" fill="var(--color-sky)" />
        <circle cx="62" cy="57" r="1.6" fill={INK} />
        <circle cx="70" cy="57" r="1.6" fill={INK} />
        <path d="M62 62 Q66 65 70 62" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M54 70 Q66 64 78 70 L78 96 L54 96 Z" fill="var(--color-sun)" />
        <path d="M76 74 L96 70" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="102" cy="69" r="8" fill="var(--color-cherry-dark)" />
        <circle cx="99" cy="66" r="2.5" fill="#fff" opacity=".4" />
        <path d="M58 76 L64 66" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="66" cy="66" r="6.5" fill="var(--color-cherry-dark)" />
        <path d="M58 96 L54 116 M74 96 L80 116" stroke="var(--color-grape)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <rect x="30" y="124" width="160" height="8" rx="4" fill="var(--color-brand-100)" />
    </svg>
  );
}

/** Caterpillar: a big soft-play caterpillar with a kid riding on its back, plus a few toys ("& many more"). */
export function CaterpillarScene({ className = "" }: { className?: string }) {
  const segs: [number, number, string][] = [
    [52, 96, "#34c78a"],
    [78, 90, "var(--color-sun)"],
    [104, 94, "#34c78a"],
    [130, 90, "var(--color-sun)"],
  ];
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M12 72 Q8 20 74 14 Q146 4 194 26 Q220 50 206 96 Q190 134 112 134 Q24 134 12 72 Z" fill="#effbe9" />
      {/* body segments with little feet */}
      {segs.map(([x, y, c], i) => (
        <g key={i}>
          <path d={`M${x - 6} ${y + 18} v8 M${x + 6} ${y + 18} v8`} stroke="var(--color-grass-dark)" strokeWidth="4" strokeLinecap="round" />
          <circle cx={x} cy={y} r="20" fill={c} />
          <circle cx={x - 6} cy={y - 8} r="5" fill="#fff" opacity=".35" />
        </g>
      ))}
      {/* head */}
      <circle cx="160" cy="78" r="24" fill="#34c78a" />
      <path d="M150 56 Q144 40 136 36 M170 56 Q176 40 184 36" stroke="var(--color-grass-dark)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="136" cy="36" r="4.5" fill="var(--color-cherry)" />
      <circle cx="184" cy="36" r="4.5" fill="var(--color-cherry)" />
      <circle cx="152" cy="76" r="4" fill="#fff" />
      <circle cx="168" cy="76" r="4" fill="#fff" />
      <circle cx="153" cy="77" r="2" fill={INK} />
      <circle cx="169" cy="77" r="2" fill={INK} />
      <path d="M151 88 Q160 96 169 88" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="146" cy="86" r="3.5" fill="var(--color-cherry)" opacity=".45" />
      <circle cx="174" cy="86" r="3.5" fill="var(--color-cherry)" opacity=".45" />
      {/* kid riding */}
      <g className="animate-bob">
        <circle cx="90" cy="44" r="10" fill={SKIN} />
        <path d="M80 42 Q90 30 100 42 Z" fill={INK} />
        <circle cx="87" cy="45" r="1.4" fill={INK} />
        <circle cx="93" cy="45" r="1.4" fill={INK} />
        <path d="M87 49 Q90 52 93 49" stroke={INK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M82 56 Q90 52 98 56 L98 72 L82 72 Z" fill="var(--color-sky)" />
        <path d="M82 58 L72 46 M98 58 L108 46" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* "and more" toys */}
      <g className="animate-float">
        <circle cx="34" cy="44" r="7" fill="var(--color-cherry)" />
        <rect x="186" y="104" width="14" height="14" rx="3" fill="var(--color-sky)" />
        <path d="M193 104 v14 M186 111 h14" stroke="#fff" strokeWidth="1.5" />
        <path d="M44 24 l2 5 5 1 -4 3 1 5 -4 -3 -4 3 1 -5 -4 -3 5 -1 Z" fill="var(--color-sun)" />
      </g>
      <rect x="22" y="124" width="176" height="6" rx="3" fill="var(--color-brand-100)" />
    </svg>
  );
}

/** Role play corner: a kid cooking at a toy kitchen, next to a toy hospital with a teddy patient. */
export function RolePlayScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M14 74 Q8 22 72 14 Q150 4 196 30 Q220 54 204 98 Q186 136 110 134 Q22 134 14 74 Z" fill="#fff1ec" />
      {/* toy kitchen */}
      <rect x="20" y="62" width="70" height="62" rx="6" fill="var(--color-sky)" />
      <rect x="16" y="56" width="78" height="10" rx="4" fill="#fff" stroke="var(--color-grape)" strokeWidth="2" />
      <rect x="28" y="76" width="54" height="38" rx="5" fill="#fff" opacity=".9" />
      <circle cx="40" cy="95" r="4" fill="var(--color-grape)" />
      <circle cx="70" cy="95" r="4" fill="var(--color-grape)" />
      {/* pot with steam */}
      <path d="M38 56 V46 Q38 42 42 42 H66 Q70 42 70 46 V56 Z" fill="var(--color-cherry)" />
      <path d="M34 46 H38 M70 46 H74" stroke="var(--color-cherry)" strokeWidth="3" strokeLinecap="round" />
      <path className="animate-bob" d="M46 36 q-4 -6 0 -12 M54 34 q-4 -6 0 -12 M62 36 q-4 -6 0 -12" stroke="#94a3b8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* kid chef */}
      <g className="animate-bob">
        <circle cx="104" cy="58" r="10" fill={SKIN} />
        <path d="M95 52 Q95 38 104 40 Q113 38 113 52 Z" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
        <circle cx="101" cy="60" r="1.4" fill={INK} />
        <circle cx="107" cy="60" r="1.4" fill={INK} />
        <path d="M101 64 Q104 66 107 64" stroke={INK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M96 70 Q104 66 112 70 L112 90 L96 90 Z" fill="var(--color-sun)" />
        <path d="M96 74 L84 62" stroke={SKIN} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M84 62 L78 56" stroke="#a16207" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* toy hospital */}
      <rect x="132" y="48" width="70" height="76" rx="6" fill="#fff" stroke="var(--color-grape)" strokeWidth="2" />
      <path d="M128 52 L167 28 L206 52 Z" fill="var(--color-grape)" />
      <rect x="160" y="34" width="14" height="14" rx="2" fill="#fff" />
      <path d="M167 37 V45 M163 41 H171" stroke="var(--color-cherry)" strokeWidth="3" strokeLinecap="round" />
      {/* bed with teddy patient */}
      <rect x="140" y="96" width="54" height="8" rx="3" fill="var(--color-sky)" />
      <path d="M142 104 V114 M192 104 V114" stroke="var(--color-grape)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="152" cy="88" r="8" fill="#c98a55" />
      <circle cx="146" cy="81" r="3" fill="#c98a55" />
      <circle cx="158" cy="81" r="3" fill="#c98a55" />
      <rect x="146" y="86" width="12" height="3" rx="1.5" fill="#fff" />
      <rect x="160" y="88" width="30" height="10" rx="4" fill="var(--color-brand-100)" />
      {/* stethoscope */}
      <path d="M176 60 q0 14 8 14 q8 0 8 -14" stroke={INK} strokeWidth="2" fill="none" />
      <circle cx="184" cy="78" r="3.5" fill="var(--color-cherry)" />
    </svg>
  );
}

/** School trip: a yellow school bus full of waving kids arriving at the play zone. */
export function SchoolTripScene({ className = "" }: { className?: string }) {
  const kids: [number, string][] = [
    [52, INK],
    [80, "#7c4a21"],
    [108, INK],
    [136, "#7c4a21"],
  ];
  return (
    <svg viewBox="0 0 220 140" className={className} aria-hidden>
      <path d="M14 74 Q8 22 72 14 Q150 4 196 30 Q220 54 204 98 Q186 136 110 134 Q22 134 14 74 Z" fill="var(--color-sun-soft)" />
      {/* bunting */}
      <path d="M30 22 Q110 40 190 22" stroke="var(--color-grape)" strokeWidth="1.5" fill="none" />
      {[46, 70, 94, 118, 142, 166].map((x, i) => (
        <path key={x} d={`M${x - 6} ${26 + (i === 0 || i === 5 ? 0 : 3)} L${x + 6} ${26 + (i === 0 || i === 5 ? 0 : 3)} L${x} ${38 + (i === 0 || i === 5 ? 0 : 3)} Z`} fill={COLORS[i % COLORS.length]} />
      ))}
      <g className="animate-bob">
        {/* bus body */}
        <rect x="30" y="50" width="160" height="58" rx="12" fill="var(--color-sun)" />
        <path d="M172 50 H178 Q190 50 190 62 V96 H172 Z" fill="var(--color-sun-dark)" />
        <rect x="30" y="92" width="160" height="6" fill="var(--color-cherry)" />
        {/* windows with kids */}
        {kids.map(([x, hair], i) => (
          <g key={x}>
            <rect x={x - 12} y="58" width="24" height="24" rx="4" fill="var(--color-sky-soft)" />
            <circle cx={x} cy="72" r="7" fill={SKIN} />
            <path d={`M${x - 7} 70 Q${x} 60 ${x + 7} 70 Z`} fill={hair} />
            <circle cx={x - 2.5} cy="72" r="1.1" fill={INK} />
            <circle cx={x + 2.5} cy="72" r="1.1" fill={INK} />
            <path d={`M${x - 2.5} 75.5 Q${x} 77.5 ${x + 2.5} 75.5`} stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" />
            {i % 2 === 0 && <path d={`M${x + 7} 78 L${x + 10} 66`} stroke={SKIN} strokeWidth="3" strokeLinecap="round" />}
          </g>
        ))}
        {/* driver window and door */}
        <rect x="156" y="58" width="22" height="24" rx="4" fill="var(--color-sky-soft)" />
        <rect x="160" y="84" width="4" height="6" rx="1" fill="var(--color-grape)" />
        <circle cx="186" cy="88" r="3" fill="#fff" />
        <text x="96" y="105" textAnchor="middle" fontSize="7" fontWeight="800" fill={INK} fontFamily="system-ui">
          SCHOOL TRIP
        </text>
      </g>
      {/* wheels */}
      {[62, 156].map((x) => (
        <g key={x}>
          <circle cx={x} cy="110" r="11" fill={INK} />
          <circle cx={x} cy="110" r="4.5" fill="#cbd5e1" />
        </g>
      ))}
      <rect x="14" y="121" width="192" height="4" rx="2" fill="var(--color-brand-100)" />
      <g className="animate-float">
        <circle cx="200" cy="44" r="7" fill="var(--color-cherry)" />
        <path d="M200 51 Q203 60 199 68" stroke="var(--color-grape)" strokeWidth="1" fill="none" />
      </g>
    </svg>
  );
}

/** Balloon arch decoration over a party backdrop. */
export function BalloonArchScene({ className = "", accent = "var(--color-sky)" }: { className?: string; accent?: string }) {
  const arch: [number, number, string][] = [];
  const palette = [accent, "var(--color-sun)", "var(--color-cherry)", "#ffffff", "var(--color-grape)"];
  for (let i = 0; i <= 18; i++) {
    const t = Math.PI - (i / 18) * Math.PI;
    arch.push([Math.round(110 + Math.cos(t) * 82), Math.round(132 - Math.sin(t) * 100), palette[i % palette.length]]);
  }
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden>
      <rect width="220" height="160" fill="var(--color-mint-soft)" />
      <rect x="44" y="46" width="132" height="92" rx="12" fill="var(--color-sky-soft)" />
      <circle cx="110" cy="86" r="26" fill={accent} opacity=".25" />
      <text x="110" y="83" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--color-grape)" fontFamily="system-ui">
        LET&apos;S
      </text>
      <text x="110" y="99" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--color-grape)" fontFamily="system-ui">
        CELEBRATE
      </text>
      {arch.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" fill={c} stroke="#00000010" />
          <circle cx={x - 4} cy={y - 4} r="3" fill="#fff" opacity=".5" />
        </g>
      ))}
      <g className="animate-float">
        <ellipse cx="186" cy="34" rx="9" ry="11" fill="var(--color-sun)" />
        <path d="M186 45 Q190 56 186 66" stroke="var(--color-brand-100)" strokeWidth="1.2" fill="none" />
      </g>
      <rect x="0" y="138" width="220" height="22" fill="var(--color-brand-100)" />
    </svg>
  );
}

export const SCENES = {
  ballpit: BallPitScene,
  slide: SlideScene,
  trampoline: TrampolineScene,
  climb: ClimbScene,
  party: PartyScene,
  balloons: BalloonArchScene,
  sandpit: SandpitScene,
  tunnel: TunnelSlideScene,
  foampit: FoamPitScene,
  bridge: BridgeScene,
  swing: SwingsOnlyScene,
  punchingbag: PunchingBagScene,
  caterpillar: CaterpillarScene,
  roleplay: RolePlayScene,
  schooltrip: SchoolTripScene,
} as const;
export type SceneKey = keyof typeof SCENES;
