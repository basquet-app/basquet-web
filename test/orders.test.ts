import { beforeEach, describe, expect, it, vi } from "vitest";
import { placeOrder } from "@/services/client/orders";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));

const order = (status: string) => ({ order: { id: "o1", status, failureReason: null } });

beforeEach(() => api.mockReset());

describe("placing an order", () => {
  it("posts with an idempotency key and two-decimal money, then polls until filled", async () => {
    api.mockResolvedValueOnce(order("created")).mockResolvedValueOnce(order("submitted")).mockResolvedValueOnce(order("filled"));
    const result = await placeOrder({ kind: "buy", basketId: "chip-kings", amount: 5 }, 0);
    expect(result.status).toBe("filled");
    const [path, init] = api.mock.calls[0]!;
    expect(path).toBe("/orders");
    expect(init.body).toEqual({ kind: "buy", basketId: "chip-kings", amount: "5.00" });
    expect(init.idempotencyKey).toEqual(expect.any(String));
    expect(api.mock.calls.slice(1).map((c) => c[0])).toEqual(["/orders/o1", "/orders/o1"]);
  });

  it("sells one stock with its ticker and everything held", async () => {
    api.mockResolvedValueOnce(order("failed"));
    await placeOrder({ kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "all" }, 0);
    expect(api.mock.calls[0]![1].body).toEqual({ kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "all" });
    expect(api).toHaveBeenCalledTimes(1);
  });
});
