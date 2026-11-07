import type { Basket } from "@/types/basket";

// How many different stocks the held baskets add up to, counting shared tickers once.
export function countStocks(baskets: Basket[]) {
  return new Set(baskets.flatMap((b) => b.allocation.map((a) => a.label))).size;
}
