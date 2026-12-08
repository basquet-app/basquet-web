import { render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { WithdrawDialog } from "@/features/wallet/WithdrawDialog";

vi.mock("@/features/wallet/useWithdraw", () => ({
  useWithdraw: () => ({ step: "signing", value: 1, to: "0x0000000000000000000000000000000000000001" }),
}));

it("unmounts the native dialog while the wallet owns the signing prompt", () => {
  const { container } = render(<WithdrawDialog open cash={4} onClose={() => {}} />);
  expect(container.querySelector("dialog")).toBeNull();
});
