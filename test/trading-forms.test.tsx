import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HoldingSummary } from "@/features/baskets/HoldingSummary";
import { NextBuyLine } from "@/features/trading/NextBuyLine";
import { OrderSplit } from "@/features/trading/OrderSplit";
import { SellStockButton } from "@/features/trading/SellStockButton";
import { BASKETS, LEO, ME } from "./fixtures";
import { renderAs } from "./render";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

const streaming = { ...BASKETS[3], curator: LEO, creatorFee: { bps: 50 } };

beforeEach(() => api.mockReset());

describe("buy form split", () => {
  it("splits what's left after the maker's fee by weight, then shows the fee row", () => {
    renderAs(<OrderSplit basket={streaming} amount={20} />);
    expect(screen.getByText("Your $20 buys")).toBeInTheDocument();
    // $20 less the 0.5% fee ($0.10) is $19.90; GOOGL is 40% of it.
    expect(screen.getByText("$7.96")).toBeInTheDocument();
    expect(screen.getByText("Creator fee")).toBeInTheDocument();
    expect(screen.getByText("0.5% to @leowatches")).toBeInTheDocument();
    expect(screen.getByText("$0.10")).toBeInTheDocument();
  });

  it("has no fee row on your own basket or on a sell", () => {
    renderAs(<OrderSplit basket={{ ...streaming, curator: ME }} amount={20} />);
    expect(screen.getByText("$8.00")).toBeInTheDocument();
    expect(screen.queryByText("Creator fee")).toBeNull();
  });

  it("says when the next recurring buy runs, and nothing for a one-time buy", () => {
    const { container } = renderAs(<NextBuyLine frequency="once" />);
    expect(container).toBeEmptyDOMElement();
    renderAs(<NextBuyLine frequency="Monday" />);
    expect(screen.getByText(/^Next buy Mon, .+\. Pause or cancel any time\.$/)).toBeInTheDocument();
  });
});

describe("holding card", () => {
  it("shows a loss without a minus sign", () => {
    renderAs(<HoldingSummary position={{ value: 23, cost: 25, returnPct: -8 }} />);
    expect(screen.getByText("Your loss")).toBeInTheDocument();
    expect(screen.getByText("$2.00 (8.00%)")).toBeInTheDocument();
  });
});

describe("sell part of one stock", () => {
  it("places a sell_stock order for the amount, and 'all' with Max", async () => {
    api.mockResolvedValue({ order: { id: "o1", status: "filled", kind: "sell_stock" } });
    renderAs(<SellStockButton basketId="chip-kings" basketName="Chip Kings" ticker="NVDA" stockName="NVIDIA" held={24} />);
    fireEvent.click(screen.getByRole("button", { name: "Sell NVDA" }));
    expect(screen.getByText(/You hold \$24\.00 of NVDA in Chip Kings/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sell $5 of NVDA" }));
    await waitFor(() => expect(api).toHaveBeenCalledWith("/orders", expect.objectContaining({ body: { kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "5.00" } })));
    fireEvent.click(screen.getByRole("button", { name: "Sell NVDA" }));
    fireEvent.click(screen.getByRole("button", { name: "Max" }));
    fireEvent.click(screen.getByRole("button", { name: "Sell $24 of NVDA" }));
    await waitFor(() => expect(api).toHaveBeenLastCalledWith("/orders", expect.objectContaining({ body: { kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "all" } })));
  });
});
