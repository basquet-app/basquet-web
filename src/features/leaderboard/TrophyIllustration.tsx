import { GiftSparkles } from "@/features/gifts/GiftSparkles";

const LEAF = "M0 -10C4.5 -5 4.5 5 0 10C-4.5 5 -4.5 -5 0 -10Z";
// Leaves along the left branch as [x, y, angle], kept below the handles; the right branch mirrors them.
const LEAVES: [number, number, number][] = [
  [73, 165, -58],
  [63, 156, -42],
  [55, 145, -26],
  [49, 133, -12],
];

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
        {/* Laurel branches wrap the base, clear of the handles. */}
        <g className="fill-lime-pressed opacity-75">
          <path d="M80 172C60 162 48 148 50 124M160 172C180 162 192 148 190 124" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-lime-pressed" />
          {LEAVES.map(([x, y, a]) => (
            <path key={`l${y}`} d={LEAF} transform={`translate(${x} ${y}) rotate(${a})`} />
          ))}
          {LEAVES.map(([x, y, a]) => (
            <path key={`r${y}`} d={LEAF} transform={`translate(${240 - x} ${y}) rotate(${-a})`} />
          ))}
        </g>
        <path d="M80 62c-24 0-26 36 6 40M160 62c24 0 26 36-6 40" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-lime-pressed" />
        <path d="M76 46h88v20c0 30-20 54-44 54s-44-24-44-54z" fill="url(#trophy-cup)" />
        <path d="M142 46h22v20c0 28-17 50-40 54 13-9 18-30 18-54z" className="fill-on-lime opacity-10" />
        <ellipse cx="120" cy="46" rx="44" ry="6" className="fill-lime-pressed" />
        <ellipse cx="120" cy="46" rx="44" ry="6" fill="none" strokeWidth="2" className="stroke-lime-strong" />
        <path d="M86 60v8c0 16 6 30 16 40" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-lime-strong opacity-80" />
        <path d="M120 68l4.4 9 9.9 1.4-7.2 7 1.7 9.9-8.8-4.7-8.8 4.7 1.7-9.9-7.2-7 9.9-1.4z" className="fill-on-lime opacity-20" />
        <path d="M111 120h18l4 24h-26z" className="fill-lime" />
        <rect x="96" y="144" width="48" height="12" rx="3" className="fill-lime-pressed" />
        <rect x="84" y="156" width="72" height="14" rx="4" className="fill-lime" />
        <rect x="84" y="156" width="72" height="3" rx="1.5" className="fill-lime-strong" />
        <rect x="106" y="161" width="28" height="5" rx="2" className="fill-on-lime opacity-20" />
        <GiftSparkles animated={false} />
      </svg>
    </div>
  );
}
