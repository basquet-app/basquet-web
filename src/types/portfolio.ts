import type { ActivityKind } from "@/api/types";
import type { IconName } from "@/constants/icons";

/** A day you bought, sold or received a gift of a basket; `at` places it on the 1H and 1D charts. */
export type Trade = { day: string; side: "buy" | "sell" | "gift"; at?: string };

export type PortfolioPosition = {
  basketId: string;
  value: number;
  /** What you paid for what you still hold. */
  cost: number;
  returnPct: number;
  weight: number;
  /** How far it sits from its target weights, in basis points; null when a price is missing. */
  driftBps?: number | null;
  trades: Trade[];
};

export type ActivityItem = {
  id: string;
  kind: ActivityKind;
  icon: IconName;
  title: string;
  /** What's worth saying under the title (a status that isn't obvious, or Card / Wallet); rows add the clock time. */
  detail: string;
  /** The backend's status line in full, for the desktop table's Status column. */
  status: string;
  pending: boolean;
  failed: boolean;
  amount?: number;
  /** Money that came to you (sells, deposits, claimed gifts, creator fees), shown with a +. */
  incoming: boolean;
  href?: string;
  txHash?: string;
  /** The Base transaction that moved the money, on a block explorer; absent while nothing has been sent. */
  txUrl?: string;
  source?: "card" | "wallet";
  createdAt: string;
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
  /** Trades by basket id, including baskets you've since sold out of. */
  tradeHistory: Record<string, Trade[]>;
};
