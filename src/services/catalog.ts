import { allocation, BASKETS } from "@/data/baskets";
import { CHIP_RESULTS, SEARCH_TAGS, STOCKS } from "@/data/stocks";
import { fitToEnd, priceWalk, smoothWalk } from "@/data/walk";
import { hashString } from "@/lib/identity";
import type { Basket } from "@/types/basket";
import type { Stock, StockColor } from "@/types/stock";

export async function listBaskets(): Promise<Basket[]> {
  return BASKETS;
}

export async function getBasket(id: string): Promise<Basket | undefined> {
  return BASKETS.find((b) => b.id === id);
}

// Most-held baskets first, skipping any the caller already owns.
export async function listTrendingBaskets(limit: number, exclude: string[] = []): Promise<Basket[]> {
  return BASKETS.filter((b) => !exclude.includes(b.id))
    .sort((a, b) => b.holders - a.holders)
    .slice(0, limit);
}

export async function listBasketsBy(handle: string): Promise<Basket[]> {
  return BASKETS.filter((b) => b.curator.handle === handle);
}

export async function getBasketsByIds(ids: string[]): Promise<Basket[]> {
  return ids.flatMap((id) => BASKETS.find((b) => b.id === id) ?? []);
}

export async function getBasketStocks(basket: Basket): Promise<Stock[]> {
  return basket.allocation.flatMap((item) => {
    const stock = STOCKS[item.label];
    return stock ? [{ ...stock, color: item.color ?? 1 }] : [];
  });
}

export async function searchStocks(exclude: string[]): Promise<Stock[]> {
  return CHIP_RESULTS.filter(([ticker]) => !exclude.includes(ticker)).map(([ticker, color]) => ({ ...STOCKS[ticker], color }));
}

// Every stock for the basket picker, with the given tickers first.
export async function listStockPool(first: string[]): Promise<Stock[]> {
  const order = [...first, ...Object.keys(STOCKS).filter((t) => !first.includes(t))];
  return order.flatMap((ticker, i) => (STOCKS[ticker] ? [{ ...STOCKS[ticker], color: ((i % 6) + 1) as StockColor }] : []));
}

export function getBasketSeries(basket: Basket) {
  const seed = hashString(basket.id) % 97;
  const drift = basket.returnPct / 9000;
  const fit = (length: number, offset: number, share: number) => {
    const walk = smoothWalk(priceWalk(length, seed + offset, drift));
    return fitToEnd(walk, walk[0] * (1 + (basket.returnPct * share) / 100));
  };
  return { "1M": fit(30, 1, 1 / 12), "6M": fit(60, 2, 1 / 2), "1Y": fit(90, 3, 1) };
}

export async function getBuilderSeed() {
  const items = allocation([["NVDA", 30], ["MSFT", 25], ["VRT", 20], ["ANET", 15], ["CEG", 10]]);
  const names = Object.fromEntries(items.map((s) => [s.label, STOCKS[s.label]?.name ?? s.label]));
  const picked = items.map((s) => s.label);
  const [results, pool] = await Promise.all([searchStocks(picked), listStockPool(picked)]);
  return { items, names, results, pool, tags: SEARCH_TAGS };
}
