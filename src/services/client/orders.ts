import { api } from "@/api/browser";
import { newIdempotencyKey } from "@/api/client";
import { toAmount } from "@/api/mappers";
import type { Cadence, OrderDto, OrderKind, RecurringDto } from "@/api/types";

const POLL_MS = 1200;
// Stop waiting after about a minute; the order keeps settling in the background and shows up in Portfolio.
const MAX_POLLS = 50;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const isPending = (order: OrderDto) => order.status === "created" || order.status === "submitted";

export type NewOrder = { kind: OrderKind; basketId: string; amount?: number | "all"; ticker?: string };

// Places the order (one idempotency key per tap, so a retry can't buy twice), then polls until it fills or fails.
export async function placeOrder({ kind, basketId, amount, ticker }: NewOrder, pollMs = POLL_MS): Promise<OrderDto> {
  const body = { kind, basketId, ...(ticker ? { ticker } : {}), ...(amount !== undefined ? { amount: amount === "all" ? "all" : toAmount(amount) } : {}) };
  let { order } = await api<{ order: OrderDto }>("/orders", { method: "POST", body, idempotencyKey: newIdempotencyKey() });
  for (let i = 0; i < MAX_POLLS && isPending(order); i++) {
    await wait(pollMs);
    ({ order } = await api<{ order: OrderDto }>(`/orders/${order.id}`));
  }
  return order;
}

// A weekly or monthly buy of this basket, run by the backend's scheduler.
export async function startRecurring(basketId: string, amount: number, cadence: Cadence) {
  return (await api<{ recurring: RecurringDto }>("/recurring", { method: "POST", body: { basketId, amount: toAmount(amount), cadence } })).recurring;
}

export function setRecurringPaused(id: string, paused: boolean) {
  return api(`/recurring/${id}`, { method: "PATCH", body: { status: paused ? "paused" : "active" } });
}

// Rebalance every basket you hold back to its target weights; each runs as its own order in the background.
export function rebalanceAll(basketIds: string[]) {
  return Promise.all(basketIds.map((basketId) => api("/orders", { method: "POST", body: { kind: "rebalance", basketId }, idempotencyKey: newIdempotencyKey() })));
}
