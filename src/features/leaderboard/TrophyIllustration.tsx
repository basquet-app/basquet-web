import { GiftSparkles } from "@/features/gifts/GiftSparkles";

// Banner art for the leaderboard: a flat lime trophy that lands once with a bounce, then the star and sparkles pop.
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
        {/* Trophy sits right of centre, near the right-hand sparkle. */}
        <g transform="translate(28 0)">
          <ellipse cx="120" cy="178" rx="62" ry="7" fill="url(#trophy-shadow)" className="trophy-shadow" />
          <g className="trophy-land">
          <path d="M80 62c-24 0-26 36 6 40M160 62c24 0 26 36-6 40" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-lime-pressed" />
          <path d="M76 46h88v20c0 30-20 54-44 54s-44-24-44-54z" fill="url(#trophy-cup)" />
          <path d="M142 46h22v20c0 28-17 50-40 54 13-9 18-30 18-54z" className="fill-on-lime opacity-10" />
          <ellipse cx="120" cy="46" rx="44" ry="6" className="fill-lime-pressed" />
          <ellipse cx="120" cy="46" rx="44" ry="6" fill="none" strokeWidth="2" className="stroke-lime-strong" />
          <path d="M86 60v8c0 16 6 30 16 40" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-lime-strong opacity-80" />
          <path d="M120 68l4.4 9 9.9 1.4-7.2 7 1.7 9.9-8.8-4.7-8.8 4.7 1.7-9.9-7.2-7 9.9-1.4z" className="fill-on-lime opacity-20 gift-pop" />
          <path d="M111 120h18l4 24h-26z" className="fill-lime" />
          <rect x="96" y="144" width="48" height="12" rx="3" className="fill-lime-pressed" />
          <rect x="84" y="156" width="72" height="14" rx="4" className="fill-lime" />
          <rect x="84" y="156" width="72" height="3" rx="1.5" className="fill-lime-strong" />
          <rect x="106" y="161" width="28" height="5" rx="2" className="fill-on-lime opacity-20" />
          </g>
        </g>
        <GiftSparkles leftOffset={32} />
      </svg>
    </div>
  );
}
