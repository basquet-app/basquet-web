import type { Basket } from "@/types/basket";

// How many different stocks the held baskets add up to, counting shared tickers once.
export function countStocks(baskets: Basket[]) {
  return new Set(baskets.flatMap((b) => b.allocation.map((a) => a.label))).size;
}

// Up or down on a basket since you bought it; within half a cent counts as flat, so a fresh buy isn't "a loss of $0.00".
export function holdingGain({ value, cost }: { value: number; cost: number }) {
  const gain = value - cost;
  return { gain, tone: gain > 0.004 ? ("up" as const) : gain < -0.004 ? ("down" as const) : ("flat" as const) };
}
