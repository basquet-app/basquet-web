import { StockIcon } from "@/components/market/StockIcon";
import { GiftSparkles } from "./GiftSparkles";

const LOGO = "absolute shadow-xl ring-2 ring-surface-2 glow-lime";
const DEFAULT_TICKERS = ["NVDA", "MSFT", "AAPL"];

type GiftIllustrationProps = {
  /** Up to three tickers, biggest first: centre, then left, then right. */
  tickers?: string[];
  /** Short label on the gift tag, e.g. "$35". */
  tag?: string;
};

// Banner art: an open lime gift box with stock logos floating up out of it, "a gift that grows".
// Plays once on mount (lid pops, logos rise, sparkles pop); reduced motion shows the finished scene.
// The SVG viewBox matches the 240×192 box, so the logo offsets below use the same units.
export function GiftIllustration({ tickers = DEFAULT_TICKERS, tag }: GiftIllustrationProps) {
  const [center, left, right] = [0, 1, 2].map((i) => tickers[i] ?? DEFAULT_TICKERS[i]);
  return (
    <div aria-hidden className="relative h-48 w-60 flex-none">
      <svg viewBox="0 0 240 192" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="gift-box" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="stop-lime" />
            <stop offset="1" className="stop-lime-pressed" />
          </linearGradient>
          <linearGradient id="gift-lid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className="stop-lime-strong" />
            <stop offset="1" className="stop-lime" />
          </linearGradient>
          <radialGradient id="gift-shadow">
            <stop offset="0" className="stop-lime" stopOpacity="0.16" />
            <stop offset="1" className="stop-lime" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="126" cy="176" rx="70" ry="8" fill="url(#gift-shadow)" />
        <rect x="72" y="112" width="108" height="60" rx="10" fill="url(#gift-box)" />
        <rect x="78" y="112" width="96" height="3" rx="1.5" className="fill-lime-strong" />
        <rect x="76" y="122" width="3" height="42" rx="1.5" className="fill-lime-strong opacity-80" />
        <rect x="116" y="112" width="20" height="60" className="fill-on-lime opacity-15" />
        <rect x="116" y="112" width="2" height="60" className="fill-lime-strong opacity-70" />
        <g className="gift-lid">
          <rect x="64" y="92" width="124" height="22" rx="7" fill="url(#gift-lid)" />
          {/* Ribbon sits a little right in the lid's own frame so it lands over the box ribbon once tilted. */}
          <rect x="118.5" y="92" width="20" height="22" className="fill-on-lime opacity-15" />
          <rect x="118.5" y="92" width="2" height="22" className="fill-lime-strong opacity-70" />
          <path d="M126 93l-12 32 4.5-2 2 5.5 10-35.5zM131 93l12 32-4.5-2-2 5.5-10-35.5z" className="fill-lime-pressed" />
          <path d="M128.5 92c-10-14-28-16-28-6s18 8 28 6c10 2 28 4 28-6s-18-8-28 6z" className="fill-lime-pressed" />
          <circle cx="128.5" cy="91" r="3.5" className="fill-lime-strong" />
          {tag ? (
            <g>
              <path d="M131 92c18 4 32 16 41 30" fill="none" strokeWidth="1" className="stroke-paper opacity-60" />
              <path d="M178 116h26a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-26l-7-9z" className="fill-paper" />
              <circle cx="177" cy="125" r="1.6" className="fill-surface-2" />
              <text x="192" y="128.5" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-on-paper">
                {tag}
              </text>
            </g>
          ) : null}
        </g>
        <GiftSparkles />
      </svg>
      <StockIcon ticker={left} size={32} className={`${LOGO} gift-rise-2 top-10.5 left-15.5 -rotate-10`} />
      <StockIcon ticker={center} size={44} className={`${LOGO} gift-rise-1 top-4.5 left-26.5 -rotate-4`} />
      <StockIcon ticker={right} size={36} className={`${LOGO} gift-rise-3 top-8.5 left-41.5 rotate-8`} />
    </div>
  );
}
