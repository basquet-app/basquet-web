import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const { cancelRecurring } = vi.hoisted(() => ({ cancelRecurring: vi.fn() }));
vi.mock("next/navigation", () => ({ usePathname: () => "/portfolio" }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("@/services/client/orders", () => ({ cancelRecurring, setRecurringPaused: vi.fn() }));

import { RecurringBuys } from "@/features/portfolio/RecurringBuys";

const PLAN = { id: "r1", basketId: "moonshots", amount: 25, cadence: "weekly", nextBuy: "Mon", buys: 2 };

describe("stopping a recurring buy", () => {
  it("asks first, then cancels it and drops it from the list", async () => {
    cancelRecurring.mockResolvedValue(undefined);
    render(<RecurringBuys items={[PLAN]} baskets={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Stop this recurring buy" }));
    expect(cancelRecurring).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(cancelRecurring).toHaveBeenCalledWith("r1");
    expect(screen.getByText("No recurring buys")).toBeInTheDocument();
  });

  it("puts it back when the cancel fails", async () => {
    cancelRecurring.mockRejectedValue(new Error("offline"));
    render(<RecurringBuys items={[PLAN]} baskets={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Stop this recurring buy" }));
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    await waitFor(() => expect(screen.getByText("$25 weekly")).toBeInTheDocument());
  });
});
