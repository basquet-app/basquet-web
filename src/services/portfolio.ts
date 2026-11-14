import type { Series } from "@/types/chart";
import { cache } from "react";
import { orFallback } from "@/api/client";
import { toMoney, toRecurring } from "@/api/mappers";
import { serverApi, sessionToken } from "@/api/server";
import { toActivity } from "@/api/social-mappers";
import type { ActivityDto, HistoryDto, PortfolioDto, RecurringDto } from "@/api/types";
import { toExposure } from "@/lib/exposure";
import { pickMovers } from "@/lib/movers";
import type { Basket } from "@/types/basket";
import type { ActivityItem, Portfolio, RecurringBuy } from "@/types/portfolio";
import type { AllocationItem, Stock } from "@/types/stock";
import { getBasketStocks } from "./catalog";

const PERIODS = ["1M", "6M", "1Y", "ALL"] as const;
const EMPTY: Portfolio = { value: 0, change: 0, changePct: 0, balance: 0, positions: [], activity: [], recurring: [] };

// Signed-out visitors (and expired sessions) simply have nothing yet.
const signedInRead = async <T,>(path: string, fallback: T) => ((await sessionToken()) ? orFallback(serverApi<T>(path), fallback) : fallback);

const fetchPortfolio = cache(() => signedInRead<PortfolioDto | null>("/portfolio", null));

const listRecurring = cache(async (): Promise<RecurringBuy[]> => (await signedInRead<{ recurring: RecurringDto[] }>("/recurring", { recurring: [] })).recurring.map(toRecurring));

// Newest first; the endpoint is new, so a missing one shows an empty list.
const listActivity = cache(async (): Promise<ActivityItem[]> => (await signedInRead<{ items: ActivityDto[] }>("/activity", { items: [] })).items.map(toActivity));

export async function getPortfolio(): Promise<Portfolio> {
  const [dto, recurring, activity] = await Promise.all([fetchPortfolio(), listRecurring(), listActivity()]);
  if (!dto) return EMPTY;
  return {
    value: toMoney(dto.total),
    change: toMoney(dto.change),
    changePct: dto.changePct,
    balance: toMoney(dto.cash),
    positions: dto.positions.map((p) => ({ basketId: p.basketId, value: toMoney(p.value), returnPct: p.returnPct, weight: p.weight, driftBps: p.driftBps ?? null })),
    activity,
    recurring,
  };
}

export async function getExposure(): Promise<AllocationItem[]> {
  return toExposure((await fetchPortfolio())?.exposure ?? []);
}

// What you hold, day by day, for each chart range.
export async function getPortfolioSeries(): Promise<Series> {
  const empty: HistoryDto = { period: "", points: [] };
  const histories = await Promise.all(PERIODS.map((period) => signedInRead(`/portfolio/history?period=${period}`, empty)));
  return {
    values: Object.fromEntries(PERIODS.map((period, i) => [period, histories[i].points.map((p) => Number(p.value))])),
    days: Object.fromEntries(PERIODS.map((period, i) => [period, histories[i].points.map((p) => p.day)])),
  };
}

// The stocks inside your baskets that moved most today, biggest swing first.
export async function todaysMovers(baskets: Basket[], limit = 4): Promise<Stock[]> {
  const stocks = await Promise.all(baskets.map(getBasketStocks));
  return pickMovers(stocks.flat(), limit);
}
