import type { Series } from "@/types/chart";
import { cache } from "react";
import { isStatus } from "@/api/client";
import { toBasket, toStock } from "@/api/mappers";
import { serverApi } from "@/api/server";
import type { BasketDto, HistoryDto, StockDto } from "@/api/types";
import { colorAt } from "@/lib/stock-color";
import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";

const SERIES_PERIODS = ["1M", "6M", "1Y"] as const;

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

// Most-held baskets first, skipping any the caller already owns.
export async function listTrendingBaskets(limit: number, exclude: string[] = []): Promise<Basket[]> {
  return (await listBaskets())
    .filter((b) => !exclude.includes(b.id))
    .sort((a, b) => b.holders - a.holders)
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
  const histories = await Promise.all(SERIES_PERIODS.map((period) => serverApi<HistoryDto>(`/baskets/${encodeURIComponent(id)}/history?period=${period}`)));
  return {
    values: Object.fromEntries(SERIES_PERIODS.map((period, i) => [period, histories[i].points.map((p) => Number(p.value) * 100)])),
    days: Object.fromEntries(SERIES_PERIODS.map((period, i) => [period, histories[i].points.map((p) => p.day)])),
  };
}

// One line for a share card's chart: the basket's index over a period, from a given day on when there is one; empty if it fails.
export async function getBasketLine(id: string, period: Basket["period"], fromDay?: string): Promise<number[]> {
  const history = await serverApi<HistoryDto>(`/baskets/${encodeURIComponent(id)}/history?period=${period}`).catch(() => undefined);
  const points = (history?.points ?? []).filter((p) => !fromDay || p.day >= fromDay.slice(0, 10));
  return points.map((p) => Number(p.value));
}

// Every stock you can buy on Base, for the basket picker, ones already in baskets first.
export async function listStockPool(): Promise<Stock[]> {
  const [stocks, baskets] = await Promise.all([listStocks(), listBaskets()]);
  const held = [...new Set(baskets.flatMap((b) => b.allocation.map((a) => a.label)))];
  const order = [...held, ...Object.keys(stocks).filter((t) => !held.includes(t))];
  const buyable = order.filter((ticker) => stocks[ticker]?.tradable !== false);
  return buyable.flatMap((ticker, i) => (stocks[ticker] ? [{ ...stocks[ticker], color: colorAt(i) }] : []));
}
