import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BoughtDialog } from "@/features/trading/BoughtDialog";
import { ProcessingDialog } from "@/features/trading/ProcessingDialog";
import { MyPostsContext } from "@/features/feed/my-posts-context";
import { renderAs } from "./render";

vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("@/components/session/LivePricesProvider", () => ({ useQuotes: () => ({ TTWO: { price: 238.91, change: 0, name: "Take-Two Interactive" } }) }));

const LEGS = [
  { ticker: "TTWO", amount: "2.00", shares: "0.0084", price: "238.91" },
  { ticker: "META", amount: "1.50", shares: "0.0023", price: "662.51" },
];

afterEach(() => vi.useRealTimers());

describe("buy done", () => {
  it("prints a receipt with the total and each stock, and says the date the next buy goes in", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-09T13:00:00Z"));
    renderAs(<BoughtDialog open onClose={vi.fn()} basketName="Play & Stream" amount={5} stockCount={2} repeats="Monday" basketId="play-stream" orderId="o1" legs={LEGS} />);
    expect(screen.getByText("Spread across 2 stocks, gas\u2011free. Next $5.00 goes in Mon, Dec 14.")).toBeInTheDocument();
    expect(screen.getByText("$5.00")).toBeInTheDocument();
    expect(screen.getByText("every week")).toBeInTheDocument();
    expect(screen.getByText("Take-Two Interactive")).toBeInTheDocument();
    expect(screen.getByText("META")).toBeInTheDocument();
    expect(screen.queryByText(/View on Basescan|View order/)).toBeNull();
    expect(screen.queryByText("Amount")).toBeNull();
  });
});

describe("order feedback", () => {
  it("does not infer payment or confirmation from a timer", () => {
    vi.useFakeTimers();
    renderAs(<ProcessingDialog open onClose={vi.fn()} basketName="Play & Stream" amount={5} stockCount={3} />);
    expect(screen.queryByText(/Paid/)).toBeNull();
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByText(/Waiting for confirmation/)).toBeInTheDocument();
    expect(screen.queryByText(/Confirming on Base/)).toBeNull();
  });

  it("ticks the later steps only once the order is through", () => {
    vi.useFakeTimers();
    const props = { onClose: vi.fn(), basketName: "Play & Stream", amount: 5, stockCount: 3 };
    const { rerender } = renderAs(<ProcessingDialog open {...props} />);
    const current = () => document.querySelector('[aria-current="step"]')?.textContent;
    act(() => vi.advanceTimersByTime(60_000));
    expect(current()).toMatch(/^Buying 3 stocks/);
    rerender(<ProcessingDialog open settled {...props} />);
    act(() => vi.advanceTimersByTime(450));
    expect(current()).toMatch(/^Settled on Base/);
    act(() => vi.advanceTimersByTime(450));
    expect(current()).toMatch(/^In your portfolio/);
    act(() => vi.advanceTimersByTime(450));
    expect(current()).toBeUndefined();
  });

  it("keeps Done private even with a note", () => {
    const share = vi.fn();
    const close = vi.fn();
    renderAs(<MyPostsContext.Provider value={{ posts: [], share }}>
      <BoughtDialog open onClose={close} basketId="play" basketName="Play" orderId="o1" amount={5} stockCount={2} legs={LEGS} />
    </MyPostsContext.Provider>);
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    fireEvent.change(screen.getByLabelText("Optional note"), { target: { value: "Private" } });
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(close).toHaveBeenCalledOnce();
    expect(share).not.toHaveBeenCalled();
  });

  it("publishes only by explicit action and prevents a second post", async () => {
    const share = vi.fn().mockResolvedValue("p1");
    renderAs(<MyPostsContext.Provider value={{ posts: [], share }}>
      <BoughtDialog open onClose={vi.fn()} basketId="play" basketName="Play" orderId="o1" amount={5} stockCount={2} legs={LEGS} />
    </MyPostsContext.Provider>);
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    fireEvent.click(screen.getByRole("button", { name: "Post to Feed" }));
    expect(await screen.findByText("Posted to Feed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(screen.getByRole("button", { name: "Posted to Feed" })).toBeDisabled();
    expect(share).toHaveBeenCalledOnce();
    expect(share).toHaveBeenCalledWith({ orderId: "o1", basketId: "play", action: "Bought", body: "" });
  });
});
