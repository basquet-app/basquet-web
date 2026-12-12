import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { toActivity } from "@/api/social-mappers";
import { ActivityBrowser } from "@/features/activity/ActivityBrowser";
import { RebalanceButton } from "@/features/portfolio/RebalanceButton";
import { RebalanceDialog } from "@/features/rebalance/RebalanceDialog";
import { RecentWithdrawals } from "@/features/settings/RecentWithdrawals";
import { SellButton } from "@/features/trading/SellButton";
import { WithdrawDialog } from "@/features/wallet/WithdrawDialog";
import { renderAs } from "./render";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("@/features/wallet/useWithdraw", () => ({ useWithdraw: () => ({
  step: "sent", value: 5, to: "0x1234", result: { txHash: HASH }, reset: vi.fn(),
}) }));
const HASH = "0x" + "a".repeat(64);
const SECOND = "0x" + "b".repeat(64);
const order = { id: "o1", kind: "rebalance", basketId: "chips", status: "filled", txHash: HASH };

function check(link: HTMLElement, hash = HASH) {
  expect(link).toHaveAttribute("href", `https://basescan.org/tx/${hash}`);
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
}

beforeEach(() => api.mockReset());

describe("transaction links", () => {
  it("shows the explorer after selling the entire basket even without individual fills", async () => {
    api.mockResolvedValue({ order: { ...order, kind: "sell" } });
    renderAs(<SellButton basketName="Chips" basketId="chips" stockCount={2} proceeds={10} gain={1} />);
    fireEvent.click(screen.getByRole("button", { name: "Sell" }));
    fireEvent.click(screen.getByRole("button", { name: "Sell all" }));
    check(await screen.findByRole("link", { name: "View on Basescan" }, { timeout: 3000 }));
    expect(screen.queryByText(/View order/)).toBeNull();
  });

  it("links to a completed rebalance", async () => {
    api.mockResolvedValue({ order });
    renderAs(<RebalanceDialog open onClose={vi.fn()} basketId="chips" basketName="Chips" rows={[]} value={50} title="Review" description="" />);
    fireEvent.click(screen.getByRole("button", { name: "Rebalance Chips" }));
    check(await screen.findByRole("link", { name: "View on Basescan" }));
  });

  it("keeps the transaction paired with its own basket for a bulk rebalance", async () => {
    api.mockResolvedValueOnce({ order }).mockResolvedValueOnce({ order: { ...order, id: "o2", basketId: "tech", txHash: SECOND } });
    renderAs(<RebalanceButton basketIds={["chips", "tech"]} basketNames={{ chips: "Chips", tech: "Tech" }}>Review all</RebalanceButton>);
    fireEvent.click(screen.getByRole("button", { name: "Review all" }));
    fireEvent.click(screen.getByRole("button", { name: "Rebalance" }));
    check(await screen.findByRole("link", { name: "View on Basescan: Chips" }));
    check(screen.getByRole("link", { name: "View on Basescan: Tech" }), SECOND);
  });

  it("offers a new tab for each confirmed withdrawal in settings and the receipt", async () => {
    api.mockResolvedValue({ withdrawals: [{ id: "w1", status: "sent", amount: "5.00", to: "0x1234", txHash: HASH, createdAt: new Date().toISOString() }] });
    renderAs(<RecentWithdrawals />);
    check(await screen.findByRole("link", { name: "View on Basescan" }));
    renderAs(<WithdrawDialog open onClose={vi.fn()} cash={20} />);
    expect(screen.getAllByRole("link", { name: "View on Basescan" })).toHaveLength(2);
  });

  it("keeps detail navigation separate from Basescan in both Activity layouts", () => {
    const deposit = toActivity({ id: "deposit:d1", title: "Deposited", amount: "5", detail: "USDC", kind: "deposit", href: null, txHash: HASH, createdAt: new Date().toISOString() });
    renderAs(<ActivityBrowser items={[deposit]} />);
    const links = screen.getAllByRole("link", { name: "View on Basescan: Deposited" });
    expect(links).toHaveLength(2);
    for (const link of links) check(link);
    expect(screen.getAllByRole("link", { name: /^Deposited/ })[0]).toHaveAttribute("href", "/activity/deposit%3Ad1");
  });
});
