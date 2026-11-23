import type { Series } from "@/types/chart";
import { cache } from "react";
import { isStatus } from "@/api/client";
import { toBasket, toStock } from "@/api/mappers";
import { serverApi } from "@/api/server";
import type { BasketDto, HistoryDto, StockDto } from "@/api/types";
import { ASSET_PERIODS, toSeries } from "@/lib/series";
import { colorAt } from "@/lib/stock-color";
import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";


export const listBaskets = cache(async (): Promise<Basket[]> => (await serverApi<{ baskets: BasketDto[] }>("/baskets")).baskets.map(toBasket));

export const getBasket = cache(async (id: string): Promise<Basket | undefined> => {
  try {
    return toBasket((await serverApi<{ basket: BasketDto }>(`/baskets/${encodeURIComponent(id)}`)).basket);
  } catch (error) {
    if (isStatus(error, 400, 404)) return undefined;
    throw error;
  }
});

const listStocks = cache(async (): Promise<Record<string, Stock>> => {
  const { stocks } = await serverApi<{ stocks: StockDto[] }>("/stocks");
  return Object.fromEntries(stocks.map((s, i) => [s.ticker, toStock(s, i)]));
});

// Basket of the week first, then the most-held, skipping any the caller already owns.
export async function listTrendingBaskets(limit: number, exclude: string[] = []): Promise<Basket[]> {
  return (await listBaskets())
    .filter((b) => !exclude.includes(b.id))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.holders - a.holders)
    .slice(0, limit);
}

export async function listBasketsBy(handle: string): Promise<Basket[]> {
  return (await listBaskets()).filter((b) => b.curator.handle === handle);
}

export async function getBasketsByIds(ids: string[]): Promise<Basket[]> {
  const baskets = await listBaskets();
  return ids.flatMap((id) => baskets.find((b) => b.id === id) ?? []);
}

// The basket's stocks with today's price and move, coloured by their place in the basket.
export async function getBasketStocks(basket: Basket): Promise<Stock[]> {
  const stocks = await listStocks();
  return basket.allocation.flatMap((item) => (stocks[item.label] ? [{ ...stocks[item.label], color: item.color ?? 1 }] : []));
}

// Each range as the growth of $100: the backend sends an index that starts at 1.
export async function getBasketSeries(id: string): Promise<Series> {
  const histories = await Promise.all(ASSET_PERIODS.map((period) => serverApi<HistoryDto>(`/baskets/${encodeURIComponent(id)}/history?period=${period}`)));
  return toSeries(ASSET_PERIODS, histories, (p) => Number(p.value) * 100);
}

// One stock with today's price and move; undefined when Basquet doesn't list it.
export async function getStock(ticker: string): Promise<Stock | undefined> {
  return (await listStocks())[ticker.toUpperCase()];
}

// The stock's share price over each range, in dollars.
export async function getStockSeries(ticker: string): Promise<Series> {
  const histories = await Promise.all(ASSET_PERIODS.map((period) => serverApi<HistoryDto>(`/stocks/${encodeURIComponent(ticker)}/history?period=${period}`)));
  return toSeries(ASSET_PERIODS, histories, (p) => Number(p.price));
}

// Baskets holding a stock, the biggest share of it first.
export async function basketsWith(ticker: string): Promise<{ basket: Basket; weight: number }[]> {
  return (await listBaskets())
    .map((basket) => ({ basket, weight: basket.allocation.find((a) => a.label === ticker)?.weight ?? 0 }))
    .filter((x) => x.weight > 0)
    .sort((a, b) => b.weight - a.weight);
}

// Every stock you can buy on Base, for the basket picker, ones already in baskets first.
export async function listStockPool(): Promise<Stock[]> {
  const [stocks, baskets] = await Promise.all([listStocks(), listBaskets()]);
  const held = [...new Set(baskets.flatMap((b) => b.allocation.map((a) => a.label)))];
  const order = [...held, ...Object.keys(stocks).filter((t) => !held.includes(t))];
  const buyable = order.filter((ticker) => stocks[ticker]?.tradable !== false);
  return buyable.flatMap((ticker, i) => (stocks[ticker] ? [{ ...stocks[ticker], color: colorAt(i) }] : []));
}
