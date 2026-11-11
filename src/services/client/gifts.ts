import { api } from "@/api/browser";
import { newIdempotencyKey } from "@/api/client";
import { toAmount } from "@/api/mappers";
import type { GiftDto, OrderDto } from "@/api/types";
import { SITE_URL } from "@/constants/env";
import { track } from "@/lib/observability/analytics";

type NewGift = { basketId: string; amount: number; toHandle?: string; message?: string };

// Paid from your cash and held until it's claimed or expires; with no handle it's a link anyone can claim.
export async function sendGift({ basketId, amount, toHandle, message }: NewGift) {
  const body = { basketId, amount: toAmount(amount), toHandle: toHandle || undefined, message: message || undefined };
  return (await api<{ gift: GiftDto }>("/gifts", { method: "POST", body, idempotencyKey: newIdempotencyKey() })).gift;
}

// Claiming buys the basket with the gift's money; the order settles in the background.
export async function claimGift(code: string) {
  const { order } = await api<{ order: OrderDto }>(`/gifts/${encodeURIComponent(code)}/claim`, { method: "POST" });
  track("gift_claimed", { basketId: order.basketId });
  return order;
}

export const giftLink = (code: string) => `${SITE_URL}/gift/${code}`;
