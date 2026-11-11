import type { Stock } from "@/types/stock";

// Each stock once, biggest swing today first.
export function pickMovers(stocks: Stock[], limit = 4): Stock[] {
  const seen = new Map<string, Stock>();
  stocks.forEach((s) => seen.set(s.ticker, s));
  return [...seen.values()].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, limit);
}
