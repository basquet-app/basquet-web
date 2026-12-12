"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { useQuotes } from "@/components/session/LivePricesProvider";
import { Delta } from "@/components/ui/Delta";
import { formatUsd } from "@/lib/format";
import { StockIcon } from "./StockIcon";

// Every stock's live price scrolling along the top of the app; it holds still on hover, on focus and with reduced motion.
export function StockTicker() {
  const [paused, setPaused] = useState(false);
  const stocks = Object.entries(useQuotes()).sort(([a], [b]) => a.localeCompare(b));
  return (
    <div className="sticky top-0 z-30 -mx-4 h-10 overflow-hidden border-b border-line bg-canvas sm:-mx-6 lg:-mx-8" aria-label="Stock prices">
      {stocks.length ? (
        <>
        <button
          type="button"
          className="absolute inset-y-0 right-0 z-10 grid size-10 place-items-center bg-canvas text-ink-2 hover:text-ink focus-ring motion-reduce:hidden"
          aria-label={paused ? "Resume ticker" : "Pause ticker"}
          onClick={() => setPaused(!paused)}
        >
          <Icon name={paused ? "play" : "pause"} size={16} />
        </button>
        <div
          data-paused={paused}
          className="opacity-85 hover:opacity-100 flex w-max data-[paused=true]:[animation-play-state:paused] animate-ticker hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
              {stocks.map(([ticker, quote]) => (
                <li key={ticker}>
                  <Link href={`/stocks/${ticker}`} tabIndex={copy === 1 ? -1 : undefined} className="flex h-10 items-center gap-2 px-4 text-caption whitespace-nowrap transition-colors hover:bg-glass-2 focus-ring">
                    <StockIcon ticker={ticker} size={20} />
                    <span className="font-semibold">{ticker}</span>
                    <span className="text-ink-2 tabular-nums">{formatUsd(quote.price)}</span>
                    <Delta value={quote.change} size="sm" />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        </>
      ) : null}
    </div>
  );
}
