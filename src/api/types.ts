import type { Basket, BasketTag } from "@/types/basket";
import type { Person } from "@/types/person";
import type { AllocationItem } from "@/types/stock";
import type { Reaction, SubjectPreview } from "@/types/social";

// What the backend sends. Money arrives as decimal strings ("25.00"); mappers turn these into the app's types.

export type BasketDto = Omit<Basket, "minAmount" | "curator" | "tags"> & { minAmount: string; curator: Person | null; tags?: BasketTag[] };
export type StockDto = { ticker: string; name: string; price: string; change: number; tradable?: boolean };

export type MeDto = Person & {
  id: string;
  walletAddress: string | null;
  walletDelegated: boolean;
  cash: string;
  eligible?: boolean;
  xHandle?: string | null;
  alerts?: boolean;
};

export type PortfolioDto = {
  cash: string;
  onHold: string;
  invested: string;
  total: string;
  change: string;
  changePct: number;
  positions: { basketId: string; name: string; value: string; cost: string; returnPct: number; weight: number; driftBps?: number | null }[];
  exposure: { ticker: string; value: string; weight: number }[];
};

export type HistoryDto = { period: string; points: { day: string; value: number | string }[] };

export type PostDto = {
  id: string;
  author: Person | null;
  createdAt: string;
  action: string;
  subject: { type: "basket" | "stock"; id: string; name: string };
  preview: SubjectPreview;
  body: string;
  reactions: Reaction[];
};
export type PageDto<T> = { posts: T[]; next: string | null };

export type ProfileDto = { person: Person; followers: number; following: number; isFollowing: boolean };

export type NotificationDto = { id: string; icon: string; title: string; body: string; href: string; createdAt: string; unread: boolean };

export type GiftDto = {
  id: string;
  code: string;
  from: Person | null;
  to: Person | null;
  /** The address an email gift went to; only in the sender's own lists. */
  toEmail?: string | null;
  amount: string;
  basketId: string;
  basketName: string;
  message: string | null;
  status: "pending" | "claimed" | "expired" | "cancelled" | "declined";
  expiresAt: string;
  createdAt: string;
  orderId: string | null;
};

export type OrderKind = "buy" | "sell" | "rebalance" | "sell_stock";
export type OrderDto = {
  id: string;
  kind: OrderKind;
  basketId: string;
  amount: string;
  filled: string | null;
  status: "created" | "submitted" | "filled" | "failed";
  failureReason: string | null;
  createdAt: string;
};

export type Cadence = "weekly" | "monthly";
export type RecurringDto = { id: string; basketId: string; amount: string; cadence: Cadence; status: "active" | "paused"; nextRunAt: string; buys: number };

export type SearchHitDto = { id: string; kind: "basket" | "stock"; title: string; caption: string; href: string; change?: number; items?: AllocationItem[] };
export type SearchDto = { baskets: SearchHitDto[]; stocks: SearchHitDto[]; people: Person[] };

export type LeaderDto = Person & { rank: number; rankChange?: number; basketId?: string; basketName: string; returnPct: number; items?: AllocationItem[]; holders?: number };
export type LeaderboardDto = { leaders: LeaderDto[]; stats: { investors: number; baskets: number } };

export type ActivityKind = "buy" | "sell" | "rebalance" | "deposit" | "withdrawal" | "gift_sent" | "gift_received" | "gift_claimed";
export type ActivityDto = { id: string; kind: ActivityKind; title: string; detail: string; amount: string | null; href: string | null; txHash?: string | null; createdAt: string };

export type HoldersDto = { count: number; people: Person[] };

export type AskReplyDto = {
  takeaway: string;
  points: string[];
  paragraphs: string[];
  compare?: [string, string];
  plan?: { basketId: string; amount: number; cadence: Cadence };
};
