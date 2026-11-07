import { BASKETS } from "@/data/baskets";
import { GIFTS, RECEIVED_GIFTS, SENT_GIFTS } from "@/data/gifts";
import { simulateRequest } from "@/lib/simulate";
import type { Gift, ReceivedGift, SentGift } from "@/types/gift";

export async function listGiftCodes(): Promise<string[]> {
  return GIFTS.map((g) => g.code);
}

export async function getGift(code: string): Promise<Gift | undefined> {
  return GIFTS.find((g) => g.code === code);
}

export async function claimGift(code: string): Promise<{ ok: boolean }> {
  await simulateRequest();
  return { ok: GIFTS.some((g) => g.code === code && g.status === "ready") };
}

// Attach the basket's top logos so gift rows can show what was sent.
function withItems<T extends { basketName: string }>(gift: T): T {
  const basket = BASKETS.find((b) => b.name === gift.basketName);
  return basket ? { ...gift, items: basket.allocation.slice(0, 3) } : gift;
}

export async function listSentGifts(): Promise<SentGift[]> {
  return SENT_GIFTS.map(withItems);
}

export async function listReceivedGifts(): Promise<ReceivedGift[]> {
  return RECEIVED_GIFTS.map(withItems);
}
