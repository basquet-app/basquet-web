import { beforeEach, describe, expect, it, vi } from "vitest";
import { intentKeys } from "@/lib/intent-keys";
import { placeOrder } from "@/services/client/orders";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));

const order = (status: string) => ({ order: { id: "o1", status, failureReason: null } });

beforeEach(() => api.mockReset());

describe("placing an order", () => {
  it("posts with an idempotency key and two-decimal money, then polls until filled", async () => {
    api.mockResolvedValueOnce(order("created")).mockResolvedValueOnce(order("submitted")).mockResolvedValueOnce(order("filled"));
    const result = await placeOrder({ kind: "buy", basketId: "chip-kings", amount: 5 }, intentKeys(), { pollMs: 0 });
    expect(result.status).toBe("filled");
    const [path, init] = api.mock.calls[0]!;
    expect(path).toBe("/orders");
    expect(init.body).toEqual({ kind: "buy", basketId: "chip-kings", amount: "5.00" });
    expect(init.idempotencyKey).toEqual(expect.any(String));
    expect(api.mock.calls.slice(1).map((c) => c[0])).toEqual(["/orders/o1", "/orders/o1"]);
  });

  it("sells one stock with its ticker and everything held", async () => {
    api.mockResolvedValueOnce(order("failed"));
    await placeOrder({ kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "all" }, intentKeys(), { pollMs: 0 });
    expect(api.mock.calls[0]![1].body).toEqual({ kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "all" });
    expect(api).toHaveBeenCalledTimes(1);
  });

  it("reuses the key when the same order is tried again after a dropped connection, and starts fresh once placed", async () => {
    const keys = intentKeys();
    const buy = { kind: "buy" as const, basketId: "chip-kings", amount: 5 };
    api.mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(order("filled")).mockResolvedValueOnce(order("filled"));
    await expect(placeOrder(buy, keys, { pollMs: 0 })).rejects.toThrow();
    await placeOrder(buy, keys, { pollMs: 0 });
    await placeOrder(buy, keys, { pollMs: 0 });
    const [first, retry, again] = api.mock.calls.map((c) => c[1].idempotencyKey);
    expect(retry).toBe(first);
    expect(again).not.toBe(first);
  });

  it("keeps waiting when a status check fails", async () => {
    api.mockResolvedValueOnce(order("submitted")).mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(order("filled"));
    expect((await placeOrder({ kind: "buy", basketId: "chip-kings", amount: 5 }, intentKeys(), { pollMs: 0 })).status).toBe("filled");
  });

  it("hands back an order that is still pending after the wait", async () => {
    api.mockResolvedValue(order("submitted"));
    expect((await placeOrder({ kind: "buy", basketId: "chip-kings", amount: 5 }, intentKeys(), { pollMs: 0 })).status).toBe("submitted");
  });

  it("signs each trade the order waits on once, and keeps going when signing fails", async () => {
    const toSign = (executionId: string) => ({ executionId, url: "u", body: {}, expiry: "1", idempotencyKey: executionId });
    const waiting = (executionId: string) => ({ order: { id: "o1", status: "submitted", failureReason: null, toSign: toSign(executionId) } });
    api.mockResolvedValueOnce(waiting("o1:sell")).mockResolvedValueOnce(waiting("o1:sell")).mockResolvedValueOnce(waiting("o1:buy")).mockResolvedValueOnce(order("filled"));
    const sign = vi.fn().mockRejectedValueOnce(new Error("sign_not_a_trade")).mockResolvedValue(undefined);
    expect((await placeOrder({ kind: "rebalance", basketId: "chip-kings" }, intentKeys(), { pollMs: 0, sign })).status).toBe("filled");
    expect(sign.mock.calls.map(([o]) => o.toSign.executionId)).toEqual(["o1:sell", "o1:buy"]);
  });
});
