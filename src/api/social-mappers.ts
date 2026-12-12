import { txUrl } from "@/lib/explorer";
import { ICON_PATHS, type IconName } from "@/constants/icons";
import { isToday, timeAgo } from "@/lib/time-ago";
import type { AppNotification } from "@/types/notification";
import type { ActivityItem } from "@/types/portfolio";
import type { Leader, Post } from "@/types/social";
import { toMoney, toWebHref, UNKNOWN_PERSON, withColors } from "./mappers";
import type { ActivityDto, ActivityKind, LeaderDto, NotificationDto, PostDto } from "./types";

export function toPost(dto: PostDto): Post {
  const preview = { ...dto.preview, href: dto.preview.href ? toWebHref(dto.preview.href) : undefined, items: withColors(dto.preview.items) };
  return { ...dto, author: dto.author ?? UNKNOWN_PERSON, time: timeAgo(dto.createdAt), preview };
}

// The backend names an icon; anything the app doesn't draw falls back to the bell.
const toIcon = (name: string): IconName => (name in ICON_PATHS ? (name as IconName) : "bell");

export function toNotification(dto: NotificationDto): AppNotification {
  return { ...dto, icon: toIcon(dto.icon), href: toWebHref(dto.href), time: timeAgo(dto.createdAt), when: isToday(dto.createdAt) ? "today" : "earlier" };
}

const ACTIVITY_ICONS: Record<ActivityKind, IconName> = {
  buy: "plus",
  sell: "arrow-up",
  rebalance: "swap",
  deposit: "arrow-down-left",
  gift_sent: "gift",
  gift_received: "gift",
  gift_claimed: "gift",
  withdrawal: "arrow-up",
  creator_fee: "sparkle",
};

// A gift sent to you only becomes yours when you claim it, so the claim row carries the +, not the "sent you" row.
const INCOMING = new Set<ActivityKind>(["sell", "deposit", "gift_claimed", "creator_fee"]);
// Said by the row's icon and title already, so the second line keeps only what's worth noticing.
const QUIET = new Set(["", "Completed", "Sent", "USDC"]);
const SOURCE = { card: "Card", wallet: "Wallet" } as const;

export function toActivity(dto: ActivityDto): ActivityItem {
  return {
    id: dto.id,
    kind: dto.kind,
    icon: ACTIVITY_ICONS[dto.kind] ?? "swap",
    title: dto.title,
    detail: dto.source ? SOURCE[dto.source] : QUIET.has(dto.detail) ? "" : dto.detail,
    status: dto.kind === "deposit" && dto.detail === "USDC" ? "Completed" : dto.detail,
    pending: dto.detail === "Processing" || dto.detail === "Sending",
    failed: dto.detail.startsWith("Failed"),
    amount: dto.amount ? toMoney(dto.amount) : undefined,
    incoming: INCOMING.has(dto.kind),
    href: dto.href ? toWebHref(dto.href) : undefined,
    txHash: dto.txHash ?? undefined,
    txUrl: dto.txHash ? txUrl(dto.txHash) : undefined,
    source: dto.source ?? undefined,
    createdAt: dto.createdAt,
  };
}

export function toLeader(dto: LeaderDto): Leader {
  return { ...dto, items: dto.items ? withColors(dto.items) : undefined };
}
