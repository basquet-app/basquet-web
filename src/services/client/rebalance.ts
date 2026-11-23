import { api } from "@/api/browser";
import { isStatus } from "@/api/client";
import type { HeldPosition } from "@/types/rebalance";

// Your position in one basket, or null when you don't hold it.
export async function heldPosition(basketId: string) {
  try {
    return (await api<{ position: HeldPosition }>(`/baskets/${encodeURIComponent(basketId)}/position`)).position;
  } catch (error) {
    if (isStatus(error, 404, 401)) return null;
    throw error;
  }
}

// The maker's new weights as whole percents adding to 100; holders are told and choose whether to follow.
export function updateWeights(basketId: string, weights: { ticker: string; weight: number }[], note?: string) {
  return api<{ version: number }>(`/baskets/${encodeURIComponent(basketId)}/weights`, { method: "PUT", body: { weights, ...(note ? { note } : {}) } });
}
