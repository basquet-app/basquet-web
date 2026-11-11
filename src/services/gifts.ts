import { isStatus, orFallback } from "@/api/client";
import { toGift, toReceivedGifts, toSentGifts } from "@/api/gift-mappers";
import { serverApi, sessionToken } from "@/api/server";
import type { GiftDto } from "@/api/types";
import type { Gift, ReceivedGift, SentGift } from "@/types/gift";
import { listBaskets } from "./catalog";

// Public, so the claim page shows what's inside before the person signs in.
export async function getGift(code: string): Promise<Gift | undefined> {
  try {
    return toGift((await serverApi<{ gift: GiftDto }>(`/gifts/${encodeURIComponent(code)}`)).gift);
  } catch (error) {
    if (isStatus(error, 400, 404)) return undefined;
    throw error;
  }
}

const listGifts = async (path: string) => ((await sessionToken()) ? (await orFallback(serverApi<{ gifts: GiftDto[] }>(path), { gifts: [] })).gifts : []);

export async function listSentGifts(): Promise<SentGift[]> {
  const [gifts, baskets] = await Promise.all([listGifts("/gifts/sent"), listBaskets()]);
  return toSentGifts(gifts, baskets);
}

export async function listReceivedGifts(): Promise<ReceivedGift[]> {
  const [gifts, baskets] = await Promise.all([listGifts("/gifts/received"), listBaskets()]);
  return toReceivedGifts(gifts, baskets);
}
