import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { amountHint } from "@/lib/amount";
import { useWithdraw } from "@/features/wallet/useWithdraw";

vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ signWithdrawal: vi.fn() }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

it("lets Max withdraw cash that rounds up to the cent", () => {
  const { result } = renderHook(() => useWithdraw(5.3299));
  expect(result.current.max).toBe(5.33);
  act(() => {
    result.current.setAmount("5.33");
    result.current.setTo("0x0000000000000000000000000000000000000001");
  });
  expect(result.current.amountError).toBeUndefined();
  expect(result.current.ready).toBe(true);
  expect(amountHint({ value: "5.33", balance: result.current.max, side: "Withdraw" })?.error).toBeFalsy();
});

it("speaks of withdrawing, not a basket, when the amount is too high", () => {
  expect(amountHint({ value: "6", balance: 5.33, side: "Withdraw" })?.text).toBe("You can withdraw up to $5.33. Lower the amount.");
});
