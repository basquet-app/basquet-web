import { parseAbi, encodeFunctionData } from "viem";
import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { User } from "@privy-io/react-auth";
import type { OrderDto } from "@/api/types";
import { useSignTrade } from "@/components/session/useSignTrade";

const ME = "0xAD0aB2cFFD7FD5E325e7325CAc276BaF2B0156d5";
const ROUTER = "0x698Cb2b6dd822994581fEa6eA4Fc755d1363A92F";
const USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const swapAbi = parseAbi(["struct P {address tokenIn; address tokenOut; int24 tickSpacing; address recipient; uint256 deadline; uint256 amountIn; uint256 amountOutMinimum; uint160 sqrtPriceLimitX96;}", "function exactInputSingle(P params) payable returns (uint256)"]);
const swap = { to: ROUTER, data: encodeFunctionData({ abi: swapAbi, functionName: "exactInputSingle", args: [{
  tokenIn: USDC, tokenOut: "0xb20000000000000000000078ee7ce2fe4908108c", tickSpacing: 10, recipient: ME,
  deadline: BigInt(Math.floor(Date.now() / 1000) + 600), amountIn: BigInt(1), amountOutMinimum: BigInt(1), sqrtPriceLimitX96: BigInt(0),
}] }) };
const approve = "0x095ea7b3" + ROUTER.slice(2).toLowerCase().padStart(64, "0") + "1".padStart(64, "0");
const generateAuthorizationSignature = vi.fn<(input: unknown) => Promise<{ signature: string }>>(async () => ({ signature: "c2lnbmF0dXJl" }));
const api = vi.fn<(...args: unknown[]) => Promise<unknown>>(async () => ({}));

vi.mock("@privy-io/react-auth", () => ({ useAuthorizationSignature: () => ({ generateAuthorizationSignature }) }));
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/constants/env", async (real) => ({ ...(await real<object>()), PRIVY_APP_ID: "app-1" }));

const user = { linkedAccounts: [{ type: "wallet", walletClientType: "privy", chainType: "ethereum", id: "w1", address: ME }] } as unknown as User;
const body = (calls: object[]) => ({ method: "wallet_sendCalls", caip2: "eip155:8453", sponsor: true, params: { calls } });
const expiry = String(Date.now() + 300_000);
const order = (url: string, calls: object[]) =>
  ({ id: "o1", kind: "buy", status: "submitted", toSign: { executionId: "o1:buy", url, body: body(calls), expiry, idempotencyKey: "o1:buy" } }) as unknown as OrderDto;
const MINE = "https://auth.privy.io/api/v1/wallets/w1/rpc";

beforeEach(() => { vi.clearAllMocks(); vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => ({"0xb20000000000000000000078ee7ce2fe4908108c": { ticker: "NVDA", decimals: 8 }}) }))); });

describe("signing a trade in the browser", () => {
  it("signs the exact Privy request with its headers and hands the signature to the order", async () => {
    const sign = renderHook(() => useSignTrade(user)).result.current;
    vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    await expect(sign(order(MINE, [{ to: USDC, data: approve }, swap]))).rejects.toThrow("cancelled");
    expect(generateAuthorizationSignature).not.toHaveBeenCalled();
    await sign(order(MINE, [{ to: USDC, data: approve }, swap]));
    expect(generateAuthorizationSignature).toHaveBeenCalledWith({
      version: 1,
      method: "POST",
      url: MINE,
      body: body([{ to: USDC, data: approve }, swap]),
      headers: { "privy-app-id": "app-1", "privy-idempotency-key": "o1:buy", "privy-request-expiry": expiry },
    });
    expect(api).toHaveBeenCalledWith("/orders/o1/signature", { method: "POST", body: { executionId: "o1:buy", signature: "c2lnbmF0dXJl" } });
  });

  it("refuses another wallet's request and anything that isn't a trade, without signing", async () => {
    const sign = renderHook(() => useSignTrade(user)).result.current;
    await expect(sign(order("https://auth.privy.io/api/v1/wallets/w2/rpc", [{ to: USDC, data: approve }, swap]))).rejects.toThrow("sign_wrong_wallet");
    await expect(sign(order(MINE, [{ to: USDC, data: "0xdeadbeef" }]))).rejects.toThrow("sign_not_a_trade");
    expect(generateAuthorizationSignature).not.toHaveBeenCalled();
    expect(api).not.toHaveBeenCalled();
  });
});
