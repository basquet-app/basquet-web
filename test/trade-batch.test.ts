import { describe, expect, it } from "vitest";
import { encodeFunctionData, parseAbi, type Address } from "viem";
import { isTradeBatch, toMicros } from "@/lib/trade-batch";

const USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" as Address;
const ROUTER = "0x698Cb2b6dd822994581fEa6eA4Fc755d1363A92F" as Address;
const NVDA = "0xb20000000000000000000078ee7ce2fe4908108c" as Address;
const ME = "0xAD0aB2cFFD7FD5E325e7325CAc276BaF2B0156d5";
const STRANGER = "0x000000000000000000000000000000000000dEaD" as Address;
const abi = parseAbi([
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "struct P { address tokenIn; address tokenOut; int24 tickSpacing; address recipient; uint256 deadline; uint256 amountIn; uint256 amountOutMinimum; uint160 sqrtPriceLimitX96; }",
  "function exactInputSingle(P params) payable returns (uint256)",
]);

const approve = (spender: Address) => ({ to: USDC, data: encodeFunctionData({ abi, functionName: "approve", args: [spender, BigInt(10_000_000)] }) });
const swap = (recipient: Address, router = ROUTER) => ({
  to: router,
  data: encodeFunctionData({ abi, functionName: "exactInputSingle", args: [{ tokenIn: USDC, tokenOut: NVDA, tickSpacing: 10, recipient, deadline: BigInt(1), amountIn: BigInt(10_000_000), amountOutMinimum: BigInt(1), sqrtPriceLimitX96: BigInt(0) }] }),
});
const transfer = (to: Address, amount: bigint, token = USDC) => ({ to: token, data: encodeFunctionData({ abi, functionName: "transfer", args: [to, amount] }) });
const body = (calls: object[], extra: object = {}) => ({ method: "wallet_sendCalls", caip2: "eip155:8453", sponsor: true, params: { calls }, ...extra });

describe("what the browser agrees to sign", () => {
  it("signs a trade: approvals to Aero's routers, swaps paying out to this wallet, and the creator fee shown", () => {
    expect(isTradeBatch(body([approve(ROUTER), swap(ME as Address)]), ME, null)).toBe(true);
    expect(isTradeBatch(body([approve(ROUTER), swap(ME as Address), transfer(STRANGER, BigInt(250_000))]), ME, BigInt(250_000))).toBe(true);
  });

  it("refuses anything that could send money elsewhere", () => {
    expect(isTradeBatch(body([approve(STRANGER), swap(ME as Address)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([approve(ROUTER), swap(STRANGER)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([approve(ROUTER), swap(ME as Address, STRANGER)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, BigInt(250_000))]), ME, null)).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, BigInt(250_001))]), ME, BigInt(250_000))).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, BigInt(250_000)), transfer(STRANGER, BigInt(250_000))]), ME, BigInt(250_000))).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, BigInt(250_000), NVDA)]), ME, BigInt(250_000))).toBe(false);
    expect(isTradeBatch(body([{ ...swap(ME as Address), value: "0x1" }]), ME, null)).toBe(false);
    expect(isTradeBatch(body([{ to: USDC, data: "0xdeadbeef" }]), ME, null)).toBe(false);
  });

  it("refuses a request that isn't a sponsored batch on Base", () => {
    const calls = [approve(ROUTER), swap(ME as Address)];
    expect(isTradeBatch(body(calls, { sponsor: false }), ME, null)).toBe(false);
    expect(isTradeBatch(body(calls, { caip2: "eip155:1" }), ME, null)).toBe(false);
    expect(isTradeBatch(body(calls, { method: "eth_sendTransaction" }), ME, null)).toBe(false);
    expect(isTradeBatch(body([]), ME, null)).toBe(false);
  });

  it("reads order amounts as USDC micros", () => {
    expect(toMicros("0.25")).toBe(BigInt(250_000));
    expect(toMicros("12")).toBe(BigInt(12_000_000));
    expect(toMicros("1.234567")).toBe(BigInt(1_234_567));
  });
});
