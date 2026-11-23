import { orFallback } from "@/api/client";
import { serverApi, sessionToken } from "@/api/server";
import type { HeldPosition } from "@/types/rebalance";

// Your position in a basket for the basket page: drift, target weights and any weights update waiting. Null if you don't hold it.
export async function getHeldPosition(basketId: string): Promise<HeldPosition | null> {
  if (!(await sessionToken())) return null;
  return (await orFallback(serverApi<{ position: HeldPosition }>(`/baskets/${encodeURIComponent(basketId)}/position`), { position: null as HeldPosition | null })).position;
}
