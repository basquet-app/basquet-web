import type { Gift } from "@/types/gift";

export type ClaimState = "gone" | "yours" | "someone-else" | "guest" | "ready";

// What a gift link should offer the person holding it (by handle, null when signed out). Pure, so the rules are tested apart from the page.
export function claimState(gift: Pick<Gift, "status" | "from" | "to">, me: string | null): ClaimState {
  if (gift.status !== "ready") return "gone";
  if (!me) return "guest";
  if (gift.from === me) return "yours";
  if (gift.to && gift.to !== me) return "someone-else";
  return "ready";
}
