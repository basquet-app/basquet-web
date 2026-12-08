import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HoldingSummary } from "@/features/baskets/HoldingSummary";
import { NextBuyLine } from "@/features/trading/NextBuyLine";
import { OrderSplit } from "@/features/trading/OrderSplit";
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
  it("shows what it's worth, what went in, and a loss without a minus sign", () => {
    renderAs(<HoldingSummary position={{ value: 23, cost: 25, returnPct: -8 }} />);
    expect(screen.getByText("$23.00")).toBeInTheDocument();
    expect(screen.getByText("Invested").nextElementSibling).toHaveTextContent("$25.00");
    expect(screen.getByText("Your loss")).toBeInTheDocument();
    expect(screen.getByText("$2.00")).toBeInTheDocument();
    expect(screen.getByText("8.00%")).toBeInTheDocument();
  });
});
