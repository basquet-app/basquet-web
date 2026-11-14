import { api } from "@/api/browser";
import { toAmount } from "@/api/mappers";
import type { GiftDto, OrderDto } from "@/api/types";
import { SITE_URL } from "@/constants/env";
import type { IntentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";

type NewGift = { basketId: string; amount: number; toHandle?: string; message?: string };

// Paid from your cash and held until it's claimed or expires; with no handle it's a link anyone can claim.
// Sending the same gift again after a dropped connection reuses its key, so it can't be sent twice.
export async function sendGift({ basketId, amount, toHandle, message }: NewGift, keys: IntentKeys) {
  const body = { basketId, amount: toAmount(amount), toHandle: toHandle || undefined, message: message || undefined };
  const { gift } = await api<{ gift: GiftDto }>("/gifts", { method: "POST", body, idempotencyKey: keys.for(JSON.stringify(body)) });
  keys.settled();
  return gift;
}

// Claiming buys the basket with the gift's money; the order settles in the background.
export async function claimGift(code: string) {
  const { order } = await api<{ order: OrderDto }>(`/gifts/${encodeURIComponent(code)}/claim`, { method: "POST" });
  track("gift_claimed", { basketId: order.basketId });
  return order;
}

// For someone who can't or won't take it: the money goes back to the sender now rather than when the gift expires.
export async function declineGift(code: string) {
  await api<{ gift: GiftDto }>(`/gifts/${encodeURIComponent(code)}/decline`, { method: "POST" });
  track("gift_declined");
}

export const giftLink = (code: string) => `${SITE_URL}/gift/${code}`;

// The sender takes back a gift nobody has claimed yet; the money returns to their balance at once.
export async function cancelGift(id: string) {
  await api<{ gift: GiftDto }>(`/gifts/${encodeURIComponent(id)}`, { method: "DELETE" });
  track("gift_cancelled");
}
