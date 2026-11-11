import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { addFunds } from "@/services/client/funding";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));

beforeEach(() => api.mockReset());

describe("Add funds", () => {
  it("uses Coinbase Onramp when the backend offers a session", async () => {
    api.mockResolvedValue({ url: "https://pay.coinbase.com/x" });
    expect(await addFunds(100)).toEqual({ kind: "onramp", url: "https://pay.coinbase.com/x" });
    expect(api).toHaveBeenCalledWith("/onramp/session", { method: "POST", body: { amount: "100.00" } });
  });

  it("falls back to dev funding when the on-ramp isn't available", async () => {
    api.mockRejectedValueOnce(new ApiError(503, "onramp_unavailable", "")).mockResolvedValueOnce(undefined);
    expect(await addFunds(25)).toEqual({ kind: "dev" });
    const [path, init] = api.mock.calls[1]!;
    expect(path).toBe("/dev/deposits");
    expect(init.body.amount).toBe("25.00");
    expect(init.idempotencyKey).toEqual(expect.any(String));
  });

  it("doesn't hide other failures", async () => {
    api.mockRejectedValueOnce(new ApiError(500, "error", "boom"));
    await expect(addFunds(25)).rejects.toThrow("boom");
  });
});
