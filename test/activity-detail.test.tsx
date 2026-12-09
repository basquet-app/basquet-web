import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { toActivity } from "@/api/social-mappers";
import type { OrderDto } from "@/api/types";
import { ActivityDetail } from "@/features/activity/ActivityDetail";
import { activityHref } from "@/features/activity/activity-row";
import { DepositDetail, EarningDetail } from "@/features/activity/EarningDetail";
import { OrderDetail } from "@/features/activity/OrderDetail";
import { WithdrawalDetail } from "@/features/activity/TransferDetail";
import { BuyModalContext } from "@/features/trading/buy-modal-context";

const api = vi.fn();
const refresh = vi.fn();
const open = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh }) }));

const show = (ui: ReactElement) => render(<BuyModalContext.Provider value={{ open }}>{ui}</BuyModalContext.Provider>);

const HASH = `0x${"ab".repeat(32)}`;
const ORDER: OrderDto = {
  id: "8f3k2a1c-0000-4000-8000-000000000001",
  kind: "buy",
  basketId: "everyday-tech",
  amount: "25.00",
  filled: "25.00",
  status: "filled",
  failureReason: null,
  txHash: HASH,
  createdAt: new Date(2026, 10, 21, 14, 14).toISOString(),
  updatedAt: new Date(2026, 10, 21, 14, 15).toISOString(),
  legs: [
    { ticker: "NVDA", side: "buy", amount: "15.00", shares: "0.082372", price: "182.10" },
    { ticker: "AAPL", side: "buy", amount: "10.00", shares: null, price: null },
  ],
};
const WITHDRAWAL = { id: "w1", to: "0x1111111111111111111111111111111111111111", amount: "10.00", status: "sent" as const, failureReason: null, txHash: HASH, createdAt: ORDER.createdAt };
const row = (id: string, kind: "deposit" | "creator_fee" | "gift_sent", extra = {}) => toActivity({ id, kind, title: "Earned from Leo Chips", detail: "Completed", amount: "0.10", href: "/gifts", createdAt: ORDER.createdAt, ...extra });

beforeEach(() => {
  api.mockReset();
  refresh.mockReset();
  open.mockReset();
});

describe("activity detail", () => {
  it("opens orders, withdrawals, deposits and fees in their own page, and gifts in Gifts", () => {
    expect(activityHref(row("order:abc", "deposit"))).toBe("/activity/order%3Aabc");
    expect(activityHref(row("fee:abc", "creator_fee"))).toBe("/activity/fee%3Aabc");
    expect(activityHref(row("gift:abc:sent", "gift_sent"))).toBe("/gifts");
  });

  it("shows a filled buy with its times, total and each stock's shares and price, and buys again", async () => {
    show(<OrderDetail order={ORDER} line="Bought Everyday Tech" names={{ NVDA: "Nvidia" }} />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("Nov 21, 2:15 PM")).toBeInTheDocument();
    expect(screen.queryByText("Creator fee")).toBeNull();
    expect(screen.getByText("What you got")).toBeInTheDocument();
    expect(screen.getByText("Nvidia")).toBeInTheDocument();
    expect(screen.getByText("0.0824 shares · avg $182.10")).toBeInTheDocument();
    expect(screen.getByText("AAPL · Waiting to fill")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View on Basescan/ })).toHaveAttribute("href", `https://basescan.org/tx/${HASH}`);
    await userEvent.click(screen.getByRole("button", { name: "Buy again" }));
    expect(open).toHaveBeenCalledWith("everyday-tech", expect.anything());
  });

  it("says a failed order bought nothing, stock by stock", () => {
    show(<OrderDetail order={{ ...ORDER, status: "failed", failureReason: "The trade didn't go through on chain" }} line="Bought Everyday Tech" names={{ NVDA: "Nvidia" }} />);
    expect(screen.getByText("What you tried to buy")).toBeInTheDocument();
    expect(screen.getByText("AAPL · Not bought")).toBeInTheDocument();
    expect(screen.queryByText(/Waiting to fill/)).toBeNull();
  });

  it("shows the maker's fee and who got it", () => {
    show(<OrderDetail order={{ ...ORDER, fee: { amount: "0.13", bps: 50, recipient: { handle: "leo" } } }} line="Bought Everyday Tech" />);
    expect(screen.getByText("Creator fee")).toBeInTheDocument();
    expect(screen.getByText("$0.13 · to @leo")).toBeInTheDocument();
  });

  it("shows a processing order without Filled, Buy again or Basescan", () => {
    show(<OrderDetail order={{ ...ORDER, status: "submitted", filled: null, txHash: null }} line="Bought Everyday Tech" />);
    expect(screen.getByText("Processing")).toBeInTheDocument();
    expect(screen.getByText("Set when the order fills")).toBeInTheDocument();
    expect(screen.queryByText("Filled")).toBeNull();
    expect(screen.queryByText("Buy again")).toBeNull();
    expect(screen.queryByText("View on Basescan")).toBeNull();
  });

  it("shows why an order failed, and a rebalance's sold and bought stocks apart", () => {
    show(<OrderDetail order={{ ...ORDER, status: "failed", failureReason: "Price moved too far", filled: null }} line="Bought Everyday Tech" />);
    expect(screen.getByText("Failed")).toBeInTheDocument();
    expect(screen.getByText("Price moved too far")).toBeInTheDocument();
    const legs = [{ ...ORDER.legs![0]!, side: "sell" as const }, ORDER.legs![1]!];
    show(<OrderDetail order={{ ...ORDER, kind: "rebalance", legs }} line="Rebalanced Everyday Tech" />);
    expect(screen.getByText("Sold")).toBeInTheDocument();
    expect(screen.getByText("Bought")).toBeInTheDocument();
  });

  it("shows a withdrawal's address, amount and transaction", () => {
    show(<WithdrawalDetail withdrawal={WITHDRAWAL} />);
    expect(screen.getAllByText("Sent")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Copy Address" })).toHaveTextContent("0x1111…1111");
    expect(screen.getByText("10.00 USDC")).toBeInTheDocument();
    expect(screen.getByText("View on Basescan")).toBeInTheDocument();
  });

  it("shows where a deposit came from, and which basket a creator fee came from", () => {
    show(<DepositDetail item={row("deposit:1", "deposit", { source: "card", amount: "20.00" })} />);
    expect(screen.getByText("Card")).toBeInTheDocument();
    expect(screen.getByText("20.00 USDC")).toBeInTheDocument();
    show(<EarningDetail item={row("fee:abc", "creator_fee")} />);
    expect(screen.getByText("Leo Chips")).toBeInTheDocument();
    expect(screen.getByText("0.10 USDC")).toBeInTheDocument();
  });
});

describe("activity detail states", () => {
  it("says when the id isn't found, and offers Try again when loading failed", async () => {
    show(<ActivityDetail data={{ type: "order", state: "missing", names: {} }} />);
    expect(screen.getByText("Couldn’t find this")).toBeInTheDocument();
    show(<ActivityDetail data={{ type: "order", state: "failed", names: {} }} />);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(refresh).toHaveBeenCalled();
  });

  it("re-reads a pending order every 1.5 s until it fills, then stops", async () => {
    vi.useFakeTimers();
    api.mockResolvedValueOnce({ order: { ...ORDER, status: "submitted" } }).mockResolvedValue({ order: ORDER });
    show(<ActivityDetail data={{ type: "order", state: "ok", order: { ...ORDER, status: "submitted", txHash: null }, names: {} }} />);
    expect(screen.getByText("Processing")).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(1500));
    expect(api).toHaveBeenCalledWith(`/orders/${ORDER.id}`);
    await act(() => vi.advanceTimersByTimeAsync(1500));
    expect(screen.getByText("Completed")).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(6000));
    expect(api).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });

  it("stops after about a minute of a withdrawal still sending", async () => {
    vi.useFakeTimers();
    api.mockResolvedValue({ withdrawal: { ...WITHDRAWAL, status: "created" } });
    show(<ActivityDetail data={{ type: "withdrawal", state: "ok", withdrawal: { ...WITHDRAWAL, status: "created", txHash: null }, names: {} }} />);
    await act(() => vi.advanceTimersByTimeAsync(1500 * 45));
    expect(api).toHaveBeenCalledTimes(40);
    expect(screen.getAllByText("Sending").length).toBeGreaterThan(0);
    vi.useRealTimers();
  });
});
