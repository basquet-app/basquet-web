import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ResendCode } from "@/features/auth/ResendCode";
import { basketHero } from "@/features/share/og/share-copy";
import { OrderCosts } from "@/features/trading/OrderCosts";

afterEach(() => vi.useRealTimers());

describe("what a trade costs", () => {
  it("shows the network fee Basquet pays, the total or what a sell brings, and how the price is set", () => {
    const { rerender } = render(<OrderCosts amount={25} />);
    expect(screen.getByText("$0.00 · paid by Basquet")).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
    expect(screen.getByText(/within a set limit/)).toBeInTheDocument();
    rerender(<OrderCosts amount={25} sell />);
    expect(screen.getByText("You get about")).toBeInTheDocument();
  });
});

describe("resending the sign-in code", () => {
  it("waits 30 seconds, resends, and waits again only when the code went out", async () => {
    vi.useFakeTimers();
    const onResend = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    render(<ResendCode onResend={onResend} />);
    expect(screen.getByRole("button", { name: "Resend code in 0:30" })).toBeDisabled();
    for (let i = 0; i < 30; i++) await act(async () => vi.advanceTimersByTime(1000));
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Resend code" })));
    expect(screen.getByRole("button", { name: "Resend code" })).toBeEnabled();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Resend code" })));
    expect(onResend).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("button", { name: "Resend code in 0:30" })).toBeDisabled();
  });
});

describe("a basket's share card", () => {
  it("leads with the return when it's up and with what's inside when it's down", () => {
    expect(basketHero(12.4, 5, "since Aug 5")).toMatchObject({ value: "+12.4%", suffix: "since Aug 5" });
    expect(basketHero(-3.1, 5, "since Aug 5")).toMatchObject({ value: "5 stocks", suffix: "in one basket" });
  });
});
