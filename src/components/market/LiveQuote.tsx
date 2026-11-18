"use client";

import { useQuote } from "@/components/session/LivePricesProvider";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { formatUsd } from "@/lib/format";

type LiveProps = { ticker: string; price: number; change: number };

// A stock's price as text, kept live; server pages pass the price they rendered with.
export function LivePrice({ ticker, price, change, className }: LiveProps & { className?: string }) {
  return <span className={className}>{formatUsd(useQuote(ticker, { price, change }).price)}</span>;
}

// A stock's price in the big split style (dollars, then lighter cents), kept live.
export function LiveMoney({ ticker, price, change, className }: LiveProps & { className?: string }) {
  return <Money value={useQuote(ticker, { price, change }).price} className={className} />;
}

// Today's move for a stock, kept live.
export function LiveChange({ ticker, price, change, size, period }: LiveProps & { size?: "sm" | "md" | "lg"; period?: string }) {
  return <Delta value={useQuote(ticker, { price, change }).change} size={size} period={period} />;
}
