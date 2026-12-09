import { act, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BoughtDialog } from "@/features/trading/BoughtDialog";
import { ProcessingDialog } from "@/features/trading/ProcessingDialog";
import { renderAs } from "./render";

vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("@/components/session/LivePricesProvider", () => ({ useQuotes: () => ({ TTWO: { price: 238.91, change: 0, name: "Take-Two Interactive" } }) }));

const LEGS = [
  { ticker: "TTWO", amount: "2.00", shares: "0.0084", price: "238.91" },
  { ticker: "META", amount: "1.50", shares: "0.0023", price: "662.51" },
];

afterEach(() => vi.useRealTimers());

describe("buy done", () => {
  it("names the stocks, says the date the next buy goes in, and doesn't repeat the amount as a row", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-09T13:00:00Z"));
    renderAs(<BoughtDialog open onClose={vi.fn()} basketName="Play & Stream" amount={5} stockCount={2} repeats="Monday" basketId="play-stream" orderId="o1" legs={LEGS} />);
    expect(screen.getByText("$5.00 spread across 2 stocks, gas\u2011free. Next $5.00 goes in Mon, Dec 14.")).toBeInTheDocument();
    expect(screen.getByText("Take-Two Interactive")).toBeInTheDocument();
    expect(screen.getByText("META")).toBeInTheDocument();
    
    expect(screen.queryByText("Amount")).toBeNull();
  });
});

describe("buying", () => {
  it("moves from buying the stocks to confirming on Base", () => {
    vi.useFakeTimers();
    renderAs(<ProcessingDialog open onClose={vi.fn()} basketName="Play & Stream" amount={5} stockCount={3} />);
    const state = (label: string) => screen.getByText(label).closest("li")?.getAttribute("data-state");
    expect(state("Buying 3 stocks")).toBe("now");
    act(() => vi.advanceTimersByTime(5_000));
    expect(state("Buying 3 stocks")).toBe("done");
    expect(state("Confirming on Base")).toBe("now");
  });

  it("ticks every step once the order is through, even before the clock moves them", () => {
    vi.useFakeTimers();
    renderAs(<ProcessingDialog open onClose={vi.fn()} basketName="Play & Stream" amount={5} stockCount={3} settled />);
    const state = (label: string) => screen.getByText(label).closest("li")?.getAttribute("data-state");
    act(() => vi.advanceTimersByTime(350));
    expect(state("Buying 3 stocks")).toBe("done");
    expect(state("Confirming on Base")).toBe("now");
    act(() => vi.advanceTimersByTime(350));
    expect(state("Confirming on Base")).toBe("done");
  });
});
