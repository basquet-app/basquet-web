import { GiftSparkles } from "@/features/gifts/GiftSparkles";

// Banner art for the leaderboard: a still, flat lime trophy framed by laurels, matching the gift box style.
export function TrophyIllustration() {
  return (
    <div aria-hidden className="relative h-48 w-60 flex-none">
      <svg viewBox="0 0 240 192" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="trophy-cup" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="stop-lime-strong" />
            <stop offset="1" className="stop-lime-pressed" />
          </linearGradient>
          <radialGradient id="trophy-shadow">
            <stop offset="0" className="stop-lime" stopOpacity="0.16" />
            <stop offset="1" className="stop-lime" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="120" cy="178" rx="62" ry="7" fill="url(#trophy-shadow)" />
        {/* Laurel branches either side, to frame the trophy. */}
        <g className="fill-lime-pressed opacity-70">
          <path d="M68 164c-16-20-20-46-10-70M172 164c16-20 20-46 10-70" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-lime-pressed" />
          <ellipse cx="62" cy="150" rx="4.5" ry="9" transform="rotate(-35 62 150)" /><ellipse cx="55" cy="136" rx="4.5" ry="9" transform="rotate(-18 55 136)" /><ellipse cx="52" cy="121" rx="4.5" ry="9" transform="rotate(-2 52 121)" /><ellipse cx="54" cy="106" rx="4.5" ry="9" transform="rotate(14 54 106)" /><ellipse cx="60" cy="92" rx="4.5" ry="9" transform="rotate(30 60 92)" />
          <ellipse cx="178" cy="150" rx="4.5" ry="9" transform="rotate(35 178 150)" /><ellipse cx="185" cy="136" rx="4.5" ry="9" transform="rotate(18 185 136)" /><ellipse cx="188" cy="121" rx="4.5" ry="9" transform="rotate(2 188 121)" /><ellipse cx="186" cy="106" rx="4.5" ry="9" transform="rotate(-14 186 106)" /><ellipse cx="180" cy="92" rx="4.5" ry="9" transform="rotate(-30 180 92)" />
        </g>
        <g>
          <path d="M80 60c-24 0-26 36 6 40M160 60c24 0 26 36-6 40" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-lime-pressed" />
          <path d="M76 44h88v22c0 30-20 54-44 54s-44-24-44-54z" fill="url(#trophy-cup)" />
          <rect x="76" y="44" width="88" height="6" rx="3" className="fill-lime-strong" />
          <path d="M86 58v10c0 16 6 30 16 40" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-lime-strong opacity-80" />
          <path d="M120 66l4.4 9 9.9 1.4-7.2 7 1.7 9.9-8.8-4.7-8.8 4.7 1.7-9.9-7.2-7 9.9-1.4z" className="fill-on-lime opacity-20" />
          <path d="M111 120h18l4 24h-26z" className="fill-lime" />
          <rect x="96" y="144" width="48" height="12" rx="3" className="fill-lime-pressed" />
          <rect x="84" y="156" width="72" height="14" rx="4" className="fill-lime" />
          <rect x="84" y="156" width="72" height="3" rx="1.5" className="fill-lime-strong" />
        </g>
        <GiftSparkles animated={false} />
      </svg>
    </div>
  );
}
