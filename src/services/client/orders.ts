import { api } from "@/api/browser";
import { toAmount } from "@/api/mappers";
import type { Cadence, OrderDto, OrderKind, RecurringDto } from "@/api/types";
import type { IntentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { report } from "@/lib/observability/report";

const POLL_MS = 1200;
// Stop waiting after about a minute; the order keeps settling in the background and shows up in Portfolio.
const MAX_POLLS = 50;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const isPending = (order: OrderDto) => order.status === "created" || order.status === "submitted";

// creatorFeeBps: the fee the buy screen showed (0 for none); the backend refuses the buy if it would charge more.
export type NewOrder = { kind: OrderKind; basketId: string; amount?: number | "all"; ticker?: string; targetVersion?: number; creatorFeeBps?: number };

export type SignTrade = (order: OrderDto, intent?: import("@/lib/trade-batch").TradeIntent) => Promise<void>;
type Wait = { sign?: SignTrade; pollMs?: number };

// Polls until the order fills or fails; a failed status check is not a failed order, so it just waits for the next one, and an
// order still pending at the end is returned as pending. With sign, each trade waiting for this person's signature (a
// rebalance has two) is signed once as it appears; one that can't be signed is reported and expires on the server.
export async function waitForOrder(first: OrderDto, { sign, pollMs = POLL_MS }: Wait = {}): Promise<OrderDto> {
  let order = first;
  const signed = new Set<string>();
  for (let i = 0; i < MAX_POLLS && isPending(order); i++) {
    const waiting = order.toSign?.executionId;
    if (order.id !== first.id) throw new Error("Unexpected order while waiting for confirmation");
    if (sign && waiting && !signed.has(waiting)) {
      signed.add(waiting);
      await sign(order).catch((error: unknown) => {
        track("trade_sign_failed", { kind: order.kind });
        report(error, { where: "sign-trade" });
      });
    }
    await wait(pollMs);
    order = (await api<{ order: OrderDto }>(`/orders/${encodeURIComponent(order.id)}`).catch(() => ({ order }))).order;
  }
  return order;
}

// Places the order, then waits for it as above. The key belongs to the request, not the call: if placing throws (a dropped
// connection), trying the same order again reuses it and can't buy twice.
export async function placeOrder({ kind, basketId, amount, ticker, targetVersion, creatorFeeBps }: NewOrder, keys: IntentKeys, options: Wait = {}): Promise<OrderDto> {
  const body = { kind, basketId, ...(ticker ? { ticker } : {}), ...(targetVersion ? { targetVersion } : {}), ...(creatorFeeBps !== undefined ? { creatorFeeBps } : {}), ...(amount !== undefined ? { amount: amount === "all" ? "all" : toAmount(amount) } : {}) };
  // Preserve the web's manual Feed preference through asynchronous fills, including retries.
  const idempotencyKey = `manual-feed:${keys.for(JSON.stringify(body))}`;
  const { order } = await api<{ order: OrderDto }>("/orders", { method: "POST", body, idempotencyKey });
  keys.settled();
  return waitForOrder(order, { ...options, sign: options.sign && ((current) => options.sign!(current, body)) });
}

// A weekly or monthly buy of this basket, run by the backend's scheduler.
export async function startRecurring(basketId: string, amount: number, cadence: Cadence) {
  return (await api<{ recurring: RecurringDto }>("/recurring", { method: "POST", body: { basketId, amount: toAmount(amount), cadence } })).recurring;
}

export function setRecurringPaused(id: string, paused: boolean) {
  return api(`/recurring/${encodeURIComponent(id)}`, { method: "PATCH", body: { status: paused ? "paused" : "active" } });
}

export function cancelRecurring(id: string) {
  return api(`/recurring/${encodeURIComponent(id)}`, { method: "DELETE" });
}

// Every held basket back to target, one order each; a retry reuses the keys, and with sign each order is followed until signed.
export async function rebalanceAll(basketIds: string[], keys: IntentKeys, sign?: SignTrade) {
  const results = await Promise.allSettled(
    basketIds.map((basketId) => api<{ order: OrderDto }>("/orders", { method: "POST", body: { kind: "rebalance", basketId }, idempotencyKey: keys.for(`rebalance:${basketId}`) })),
  );
  const failed = results.find((r) => r.status === "rejected");
  if (failed) throw failed.reason;
  keys.settled();
  const orders = results.flatMap((result) => result.status === "fulfilled" ? [result.value.order] : []);
  if (!sign) return orders;
  return Promise.all(orders.map((placed, i) => waitForOrder(placed, {
    sign: (order) => sign(order, { kind: "rebalance", basketId: basketIds[i] }),
  })));
}
