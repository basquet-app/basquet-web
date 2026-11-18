import type { IconName } from "@/constants/icons";

/** A day you bought, sold or received a gift of a basket; `at` places it on the 1H and 1D charts. */
export type Trade = { day: string; side: "buy" | "sell" | "gift"; at?: string };

export type PortfolioPosition = {
  basketId: string;
  value: number;
  returnPct: number;
  weight: number;
  /** How far it sits from its target weights, in basis points; null when a price is missing. */
  driftBps?: number | null;
  trades: Trade[];
};

export type ActivityItem = {
  id: string;
  icon: IconName;
  title: string;
  detail: string;
  /** The same detail in parts, for the desktop table's columns: "Nov 16", "$5.00", "Completed". */
  date: string;
  amount: string | null;
  status: string;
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
