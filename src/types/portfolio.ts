import type { IconName } from "@/constants/icons";

export type PortfolioPosition = {
  basketId: string;
  value: number;
  returnPct: number;
  weight: number;
  /** How far it sits from its target weights, in basis points; null when a price is missing. */
  driftBps?: number | null;
};

export type ActivityItem = {
  id: string;
  icon: IconName;
  title: string;
  detail: string;
  /** The Base transaction that moved the money, on a block explorer; absent while nothing has been sent. */
  txUrl?: string;
};

export type RecurringBuy = {
  id: string;
  basketId: string;
  amount: number;
  cadence: string;
  nextBuy: string;
  buys: number;
  paused?: boolean;
};

export type Portfolio = {
  value: number;
  change: number;
  changePct: number;
  balance: number;
  positions: PortfolioPosition[];
  activity: ActivityItem[];
  recurring: RecurringBuy[];
};
