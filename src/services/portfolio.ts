import { EXPOSURE, HOLDINGS, PORTFOLIO, PORTFOLIO_SERIES } from "@/data/portfolio";
import type { Basket } from "@/types/basket";
import type { Portfolio } from "@/types/portfolio";
import type { Stock } from "@/types/stock";
import { getBasketStocks } from "./catalog";

export async function getPortfolio(): Promise<Portfolio> {
  return PORTFOLIO;
}

export async function getEmptyPortfolio(): Promise<Portfolio> {
  return { ...PORTFOLIO, value: 0, change: 0, changePct: 0, positions: [], activity: [], recurring: [] };
}

export async function getExposure() {
  return EXPOSURE;
}

export function getPortfolioSeries() {
  return PORTFOLIO_SERIES;
}

export async function getHoldings() {
  return HOLDINGS;
}

// The stocks inside your baskets that moved most today, biggest swing first.
export async function todaysMovers(baskets: Basket[], limit = 4): Promise<Stock[]> {
  const seen = new Map<string, Stock>();
  for (const b of baskets) (await getBasketStocks(b)).forEach((s) => seen.set(s.ticker, s));
  return [...seen.values()].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, limit);
}
