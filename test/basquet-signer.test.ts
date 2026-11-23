import { describe, expect, it } from "vitest";
import { basquetSigner } from "@/features/trading/basquet-signer";

describe("Basquet's key is never added without its policy", () => {
  it("builds the signer with exactly the policy, and refuses when either id is missing", () => {
    expect(basquetSigner("signer-1", "policy-1")).toEqual({ signerId: "signer-1", policyIds: ["policy-1"] });
    expect(() => basquetSigner("signer-1", "")).toThrow("trading_policy_missing");
    expect(() => basquetSigner("", "policy-1")).toThrow("trading_policy_missing");
  });
});
