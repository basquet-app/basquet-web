import { api } from "@/api/browser";
import { toAmount } from "@/api/mappers";
import type { Cadence, OrderDto, OrderKind, RecurringDto } from "@/api/types";
import type { IntentKeys } from "@/lib/intent-keys";

const POLL_MS = 1200;
// Stop waiting after about a minute; the order keeps settling in the background and shows up in Portfolio.
const MAX_POLLS = 50;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const isPending = (order: OrderDto) => order.status === "created" || order.status === "submitted";

// creatorFeeBps: the fee the buy screen showed (0 for none); the backend refuses the buy if it would charge more.
export type NewOrder = { kind: OrderKind; basketId: string; amount?: number | "all"; ticker?: string; targetVersion?: number; creatorFeeBps?: number };

// Places the order, then polls until it fills or fails. The key belongs to the request, not the call: if placing throws
// (a dropped connection), trying the same order again reuses it and can't buy twice. A failed status check is not a failed
// order, so it just waits for the next one; an order still pending at the end is returned as pending.
export async function placeOrder({ kind, basketId, amount, ticker, targetVersion, creatorFeeBps }: NewOrder, keys: IntentKeys, pollMs = POLL_MS): Promise<OrderDto> {
  const body = { kind, basketId, ...(ticker ? { ticker } : {}), ...(targetVersion ? { targetVersion } : {}), ...(creatorFeeBps !== undefined ? { creatorFeeBps } : {}), ...(amount !== undefined ? { amount: amount === "all" ? "all" : toAmount(amount) } : {}) };
  let { order } = await api<{ order: OrderDto }>("/orders", { method: "POST", body, idempotencyKey: keys.for(JSON.stringify(body)) });
  keys.settled();
  for (let i = 0; i < MAX_POLLS && isPending(order); i++) {
    await wait(pollMs);
    order = (await api<{ order: OrderDto }>(`/orders/${encodeURIComponent(order.id)}`).catch(() => ({ order }))).order;
  }
  return order;
}

// A weekly or monthly buy of this basket, run by the backend's scheduler.
export async function startRecurring(basketId: string, amount: number, cadence: Cadence) {
  return (await api<{ recurring: RecurringDto }>("/recurring", { method: "POST", body: { basketId, amount: toAmount(amount), cadence } })).recurring;
}

export function setRecurringPaused(id: string, paused: boolean) {
  return api(`/recurring/${encodeURIComponent(id)}`, { method: "PATCH", body: { status: paused ? "paused" : "active" } });
}

// Rebalance every basket you hold back to its target weights; each runs as its own order in the background.
// Every basket is tried; if some fail, trying again reuses the keys, so the ones already queued aren't queued twice.
export async function rebalanceAll(basketIds: string[], keys: IntentKeys) {
  const results = await Promise.allSettled(
    basketIds.map((basketId) => api("/orders", { method: "POST", body: { kind: "rebalance", basketId }, idempotencyKey: keys.for(`rebalance:${basketId}`) })),
  );
  const failed = results.find((r) => r.status === "rejected");
  if (failed) throw failed.reason;
  keys.settled();
}
