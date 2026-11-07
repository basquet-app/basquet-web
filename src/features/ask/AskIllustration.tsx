import { GiftSparkles } from "@/features/gifts/GiftSparkles";

// Empty-state art for Ask: a chat bubble with a rising line, a typing bubble, and a lime sparkle that spins in.
export function AskIllustration() {
  return (
    <div aria-hidden className="relative h-40 w-60 flex-none">
      <svg viewBox="0 0 240 160" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="ask-spark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="stop-lime-strong" />
            <stop offset="1" className="stop-lime-pressed" />
          </linearGradient>
          <radialGradient id="ask-glow">
            <stop offset="0" className="stop-lime" stopOpacity="0.18" />
            <stop offset="1" className="stop-lime" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="84" r="76" fill="url(#ask-glow)" />
        <g className="gift-rise-1">
          <path d="M56 34h68a22 22 0 0 1 22 22v20a22 22 0 0 1-22 22H66l-14 12 2-13a22 22 0 0 1-20-21V56a22 22 0 0 1 22-22z" strokeWidth="1" className="fill-glass-2 stroke-glass-line" />
          <path d="M52 80l14-8 13 4 16-13 15 4 16-14" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-lime" />
        </g>
        <g className="gift-rise-2">
          <rect x="70" y="112" width="58" height="26" rx="13" strokeWidth="1" className="fill-glass-3 stroke-glass-line" />
          <circle cx="87" cy="125" r="3" className="fill-ink-3" />
          <circle cx="99" cy="125" r="3" className="fill-ink-3" />
          <circle cx="111" cy="125" r="3" className="fill-ink-3" />
        </g>
        <path d="M172 34c4 36 14 46 46 50-32 4-42 14-46 50-4-36-14-46-46-50 32-4 42-14 46-50z" fill="url(#ask-spark)" className="ask-spark" />
        <path d="M172 58c2 18 7 23 23 26-16 2-21 7-23 25" fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-lime-strong opacity-80 ask-spark" />
        <GiftSparkles />
      </svg>
    </div>
  );
}
