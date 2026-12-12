import { dayLabel } from "@/lib/time-ago";
import type { Basket } from "@/types/basket";
import type { Gift, ReceivedGift, SentGift } from "@/types/gift";
import type { Person } from "@/types/person";
import { toMoney } from "./mappers";
import type { GiftDto } from "./types";

// A gift sent as a link has no recipient until someone claims it.
const LINK: Person = { name: "Anyone with the link", handle: "" };
const DAY = 86_400_000;

const daysLeft = (iso: string, now: number) => Math.max(0, Math.ceil((new Date(iso).getTime() - now) / DAY));
const itemsOf = (baskets: Basket[], id: string) => baskets.find((b) => b.id === id)?.allocation.slice(0, 3);
const live = (g: GiftDto) => g.status === "pending" || g.status === "claimed";

const PAGE_STATUS: Record<string, Gift["status"]> = { pending: "ready", claimed: "claimed", declined: "returned", cancelled: "cancelled" };

export function toGift(dto: GiftDto): Gift {
  const status = PAGE_STATUS[dto.status] ?? "expired";
  return { code: dto.code, from: dto.from?.handle ?? "", to: dto.to?.handle, amount: toMoney(dto.amount), basketId: dto.basketId, basketName: dto.basketName, message: dto.message ?? undefined, status };
}

export function toSentGifts(gifts: GiftDto[], baskets: Basket[], now = Date.now()): SentGift[] {
  return gifts.filter(live).map((g) => ({
    id: g.id,
    code: g.code,
    to: g.to ?? (g.toEmail ? { name: g.toEmail, handle: "" } : LINK),
    toEmail: g.toEmail ?? undefined,
    amount: toMoney(g.amount),
    basketName: g.basketName,
    status: g.status === "claimed" ? "claimed" : "pending",
    when: dayLabel(g.createdAt),
    txHash: g.txHash ?? undefined,
    expiresIn: g.status === "pending" ? `${daysLeft(g.expiresAt, now)} days` : undefined,
    items: itemsOf(baskets, g.basketId),
  }));
}

export function toReceivedGifts(gifts: GiftDto[], baskets: Basket[]): ReceivedGift[] {
  return gifts.filter(live).map((g) => ({
    id: g.id,
    code: g.code,
    from: g.from ?? LINK,
    amount: toMoney(g.amount),
    basketName: g.basketName,
    status: g.status === "pending" ? "ready" : "claimed",
    when: dayLabel(g.createdAt),
    txHash: g.txHash ?? undefined,
    message: g.message ?? undefined,
    items: itemsOf(baskets, g.basketId),
  }));
}
