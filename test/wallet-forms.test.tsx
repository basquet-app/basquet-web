import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UsdcAddress } from "@/components/wallet/UsdcAddress";
import { AddressField } from "@/features/wallet/AddressField";
import { RecentAddresses } from "@/features/wallet/RecentAddresses";
import { WALLET_CHECK_MS } from "@/hooks/useWalletCheck";
import { latestPerAddress, type PastWithdrawal } from "@/services/client/withdrawals";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

const A = "0x1111111111111111111111111111111111111111";
const B = "0x2222222222222222222222222222222222222222";
const C = "0x3333333333333333333333333333333333333333";
const D = "0x4444444444444444444444444444444444444444";
const sent = (id: string, to: string): PastWithdrawal => ({ id, to, amount: "10.00", status: "sent", failureReason: null, txHash: null, createdAt: new Date().toISOString() });

beforeEach(() => api.mockReset());
afterEach(() => vi.useRealTimers());

describe("recent withdraw addresses", () => {
  it("keeps the latest send to each address, three at most", () => {
    const list = [sent("1", A), sent("2", A.toUpperCase().replace("0X", "0x")), sent("3", B), sent("4", C), sent("5", D)];
    expect(latestPerAddress(list, 3).map((w) => w.id)).toEqual(["1", "3", "4"]);
  });

  it("fills the address when one is tapped, and reads nothing until Withdraw opens", async () => {
    api.mockResolvedValue({ withdrawals: [sent("1", A), sent("2", B)] });
    const pick = vi.fn();
    const { rerender } = render(<RecentAddresses open={false} onPick={pick} />);
    expect(api).not.toHaveBeenCalled();
    rerender(<RecentAddresses open onPick={pick} />);
    fireEvent.click(await screen.findByRole("button", { name: `Send to ${B}` }));
    expect(pick).toHaveBeenCalledWith(B);
  });
});

describe("the address field", () => {
  it("pastes the clipboard, trimmed, and offers Clear once filled", async () => {
    Object.assign(navigator, { clipboard: { readText: vi.fn().mockResolvedValue(`  ${A}\n`) } });
    const change = vi.fn();
    const { rerender } = render(<AddressField value="" onChange={change} />);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Paste" })));
    expect(change).toHaveBeenCalledWith(A);
    rerender(<AddressField value={A} onChange={change} />);
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(change).toHaveBeenLastCalledWith("");
  });
});

describe("the deposit address", () => {
  it("shows the address's start and end with token and network, copies the full one, and checks for USDC every 30 seconds only while open", async () => {
    vi.useFakeTimers();
    api.mockResolvedValue({ credited: "0" });
    const writeText = vi.fn(() => Promise.resolve());
    Object.assign(navigator, { clipboard: { writeText } });
    const { rerender } = render(<UsdcAddress wallet={A} />);
    expect(screen.getByText(`${A.slice(0, 6)}…${A.slice(-4)}`)).toBeInTheDocument();
    expect(screen.getByText("USDC")).toBeInTheDocument();
    expect(screen.getByText("Base network")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Share address" })).toBeInTheDocument();
    fireEvent.click(screen.getByText("Copy address"));
    expect(writeText).toHaveBeenCalledWith(A);
    expect(api).not.toHaveBeenCalled();
    rerender(<UsdcAddress wallet={A} open />);
    expect(api).toHaveBeenCalledTimes(1);
    await act(async () => vi.advanceTimersByTime(WALLET_CHECK_MS));
    expect(api).toHaveBeenCalledTimes(2);
    expect(api).toHaveBeenLastCalledWith("/me/wallet/refresh", { method: "POST" });
    rerender(<UsdcAddress wallet={A} open={false} />);
    await act(async () => vi.advanceTimersByTime(WALLET_CHECK_MS * 2));
    expect(api).toHaveBeenCalledTimes(2);
  });
});
