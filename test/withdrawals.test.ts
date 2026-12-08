import { beforeEach, describe, expect, it, vi } from "vitest";
import { intentKeys } from "@/lib/intent-keys";
import { withdraw } from "@/services/client/withdrawals";

const api = vi.fn();
const sign = vi.fn<(message: string) => Promise<{ signature: string }>>().mockResolvedValue({ signature: "wallet-proof" });
const me = { user: { id: "account", walletAddress: "0xwallet", cash: "5.123456" } };
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => args[0] === "/me" ? Promise.resolve(me) : api(...args) }));

const TO = "0x1111111111111111111111111111111111111111";
const answer = (status: string) => ({ withdrawal: { id: "w1", to: TO, amount: "5.00", status, failureReason: null, txHash: null } });

beforeEach(() => api.mockReset());

describe("withdrawing", () => {
  it("posts the trimmed address and two-decimal amount with a key, then polls until sent", async () => {
    api.mockResolvedValueOnce(answer("created")).mockResolvedValueOnce(answer("created")).mockResolvedValueOnce(answer("sent"));
    expect((await withdraw({ to: ` ${TO} `, amount: 5 }, intentKeys(), sign, 0)).status).toBe("sent");
    const [path, init] = api.mock.calls[0]!;
    expect(path).toBe("/withdrawals");
    expect(init.body).toEqual({ to: TO, amount: "5.00", approval: { signature: "wallet-proof", expiresAt: expect.any(Number) } });
    expect(sign.mock.calls[0]?.[0]).toContain("Send 5.00 USDC");
    expect(init.idempotencyKey).toEqual(expect.any(String));
    expect(api.mock.calls.slice(1).map((c) => c[0])).toEqual(["/withdrawals/w1", "/withdrawals/w1"]);
  });

  it("sends \"all\" as is, and reuses the key when the same withdrawal is tried again after a dropped connection", async () => {
    const keys = intentKeys();
    api.mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(answer("sent")).mockResolvedValueOnce(answer("sent"));
    await expect(withdraw({ to: TO, amount: "all" }, keys, sign, 0)).rejects.toThrow();
    await withdraw({ to: TO, amount: "all" }, keys, sign, 0);
    await withdraw({ to: TO, amount: "all" }, keys, sign, 0);
    const [first, retry, again] = api.mock.calls.map((c) => c[1].idempotencyKey);
    expect(api.mock.calls[0]![1].body.amount).toBe("all");
    expect(sign.mock.lastCall?.[0]).toContain("5.123456 USDC");
    expect(retry).toBe(first);
    expect(again).not.toBe(first);
  });

  it("keeps waiting when a status check fails, and hands back one still in progress", async () => {
    api.mockResolvedValueOnce(answer("created")).mockRejectedValueOnce(new TypeError("Failed to fetch")).mockResolvedValueOnce(answer("failed"));
    expect((await withdraw({ to: TO, amount: 5 }, intentKeys(), sign, 0)).status).toBe("failed");
    api.mockReset();
    api.mockResolvedValue(answer("created"));
    expect((await withdraw({ to: TO, amount: 5 }, intentKeys(), sign, 0)).status).toBe("created");
  });
});
