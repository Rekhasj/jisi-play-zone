// The "JiSi" name with a smiling red (coral) balloon for the dot of each "i". Nothing on the J.
// Uses the dotless ı so the font's own dot doesn't show under the balloon.

function Balloon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 20 30"
      aria-hidden
      data-balloon
      className="pointer-events-none absolute left-1/2 -translate-x-1/2"
      // span has line-height 0, so its box bottom sits 0.28em above the baseline (Baloo 2);
      // the dotless ı is 0.5em tall, so the string ends just inside the top of the stem
      style={{ width: "0.32em", bottom: "0.19em" }}
    >
      <path d="M10 23 q-2.5 3 0 5 q1.5 1.2 0 2" fill="none" stroke="var(--color-ink)" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="10" cy="11" rx="8.5" ry="10" fill={color} stroke="var(--color-ink)" strokeWidth="1.6" />
      <ellipse cx="5.6" cy="5.6" rx="1.5" ry="2.3" fill="#fff" opacity=".6" transform="rotate(-25 5.6 5.6)" />
      {/* smiley face, same style as the website's balloon mascot */}
      <ellipse cx="7.2" cy="10.4" rx="1.25" ry="1.6" fill="var(--color-ink)" />
      <ellipse cx="12.8" cy="10.4" rx="1.25" ry="1.6" fill="var(--color-ink)" />
      <circle cx="7.6" cy="9.9" r="0.45" fill="#fff" />
      <circle cx="13.2" cy="9.9" r="0.45" fill="#fff" />
      <ellipse cx="5" cy="13.3" rx="1.25" ry="0.8" fill="#ffb3c7" />
      <ellipse cx="15" cy="13.3" rx="1.25" ry="0.8" fill="#ffb3c7" />
      <path d="M7.5 13.4 Q10 16.6 12.5 13.4 Q10 14.4 7.5 13.4 Z" fill="var(--color-ink)" stroke="var(--color-ink)" strokeWidth="0.4" strokeLinejoin="round" />
      <path d="M8.8 14.8 Q10 15.6 11.2 14.8" fill="#ff7a9a" />
      <path d="M8 21 L12 21 L10 23.5 Z" fill={color} stroke="var(--color-ink)" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

function I({ color }: { color: string }) {
  return (
    <span className="relative inline-block" style={{ lineHeight: 0 }}>
      ı
      <Balloon color={color} />
    </span>
  );
}

export function JiSiWordmark() {
  return (
    <span aria-label="JiSi" role="img" className="inline-block whitespace-nowrap">
      <span aria-hidden>
        J<I color="var(--color-cherry)" />S<I color="var(--color-cherry)" />
      </span>
    </span>
  );
}

// "Kids" with the same smiling balloon on the i (used before the JiSi name is revealed).
export function KidsWordmark() {
  return (
    <span aria-label="Kids" role="img" className="inline-block whitespace-nowrap">
      <span aria-hidden>
        K<I color="var(--color-cherry)" />ds
      </span>
    </span>
  );
}

// "Play · Shop · Celebrate" — the tagline used on every board, poster and banner. For dark/teal backgrounds.
export function PlayShopCelebrate({ className = "" }: { className?: string }) {
  return (
    <p className={`font-display leading-none [text-shadow:0_2px_0_rgb(18_53_91/0.25)] ${className}`}>
      <span className="text-white">Play</span>
      <span className="text-white/60"> · </span>
      <span className="text-cherry">Shop</span>
      <span className="text-white/60"> · </span>
      <span className="text-sun">Celebrate</span>
    </p>
  );
}
