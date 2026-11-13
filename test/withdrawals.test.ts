import { beforeEach, describe, expect, it, vi } from "vitest";
import { intentKeys } from "@/lib/intent-keys";
import { withdraw } from "@/services/client/withdrawals";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));

const TO = "0x1111111111111111111111111111111111111111";
const answer = (status: string) => ({ withdrawal: { id: "w1", to: TO, amount: "5.00", status, failureReason: null, txHash: null } });

beforeEach(() => api.mockReset());

describe("withdrawing", () => {
  it("posts the trimmed address and two-decimal amount with a key, then polls until sent", async () => {
    api.mockResolvedValueOnce(answer("created")).mockResolvedValueOnce(answer("created")).mockResolvedValueOnce(answer("sent"));
    expect((await withdraw({ to: ` ${TO} `, amount: 5 }, intentKeys(), 0)).status).toBe("sent");
    const [path, init] = api.mock.calls[0]!;
    expect(path).toBe("/withdrawals");
    expect(init.body).toEqual({ to: TO, amount: "5.00" });
    expect(init.idempotencyKey).toEqual(expect.any(String));
    expect(api.mock.calls.slice(1).map((c) => c[0])).toEqual(["/withdrawals/w1", "/withdrawals/w1"]);
  });

  it("sends \"all\" as is, and reuses the key when the same withdrawal is tried again after a dropped connection", async () => {
    const keys = intentKeys();
    api.mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(answer("sent")).mockResolvedValueOnce(answer("sent"));
    await expect(withdraw({ to: TO, amount: "all" }, keys, 0)).rejects.toThrow();
    await withdraw({ to: TO, amount: "all" }, keys, 0);
    await withdraw({ to: TO, amount: "all" }, keys, 0);
    const [first, retry, again] = api.mock.calls.map((c) => c[1].idempotencyKey);
    expect(api.mock.calls[0]![1].body.amount).toBe("all");
    expect(retry).toBe(first);
    expect(again).not.toBe(first);
  });

  it("keeps waiting when a status check fails, and hands back one still in progress", async () => {
    api.mockResolvedValueOnce(answer("created")).mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(answer("failed"));
    expect((await withdraw({ to: TO, amount: 5 }, intentKeys(), 0)).status).toBe("failed");
    api.mockReset();
    api.mockResolvedValue(answer("created"));
    expect((await withdraw({ to: TO, amount: 5 }, intentKeys(), 0)).status).toBe("created");
  });
});
