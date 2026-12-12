import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GiftTotals } from "@/features/gifts/GiftTotals";
import { StartCard } from "@/features/home/StartCard";
import { NotificationSettings } from "@/features/settings/NotificationSettings";
import { BuyModalContext } from "@/features/trading/buy-modal-context";
import { giftTotals } from "@/lib/gift-totals";
import { startBasket } from "@/lib/start-basket";
import { BASKETS } from "./fixtures";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

beforeEach(() => api.mockReset().mockResolvedValue({}));

describe("master push switch", () => {
  it("starts from notifications.all and saves it when flipped", () => {
    render(<NotificationSettings prefs={{ alerts: true, notifications: { all: false } }} />);
    const master = screen.getByRole("switch", { name: "Push notifications" });
    expect(master).not.toBeChecked();
    expect(screen.getByText("Off. Notices still show in Notifications.")).toBeInTheDocument();
    fireEvent.click(master);
    expect(api).toHaveBeenCalledWith("/me", expect.objectContaining({ body: { notifications: { all: true } } }));
    expect(master).toBeChecked();
  });
});

describe("Start with $5", () => {
  it("shows only while you own nothing, on the featured basket", () => {
    expect(startBasket(BASKETS, 1)).toBeUndefined();
    expect(startBasket(BASKETS, 0)?.id).toBe("chip-kings");
    expect(startBasket([BASKETS[1]!, { ...BASKETS[2]!, featured: true }], 0)?.id).toBe("big-tech-seven");
  });

  it("opens Buy for the basket with $5 filled in", () => {
    const open = vi.fn();
    render(
      <BuyModalContext.Provider value={{ open }}>
        <StartCard basket={BASKETS[0]!} guest={false} />
      </BuyModalContext.Provider>,
    );
    expect(screen.getByRole("heading", { name: /^Own \d+ stocks for \$5$/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Buy $5 of Chip Kings" }));
    expect(open).toHaveBeenCalledWith("chip-kings", { basket: undefined, amount: 5 });
  });
});

describe("gifts summary", () => {
  it("adds up Sent and Received with their counts", () => {
    expect(giftTotals([{ amount: 5 }, { amount: 20 }])).toEqual({ total: 25, count: "2 gifts" });
    render(<GiftTotals sent={[{ amount: 5 }, { amount: 20 }]} received={[{ amount: 10 }]} />);
    expect(screen.getByText("Sent")).toBeInTheDocument();
    expect(screen.getByText("$25")).toBeInTheDocument();
    expect(screen.getByText("Received")).toBeInTheDocument();
    expect(screen.getByText("$10")).toBeInTheDocument();
    expect(screen.getByText("1 gift")).toBeInTheDocument();
  });
});
