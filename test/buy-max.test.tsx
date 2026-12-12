import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BuyFlow } from "@/features/trading/BuyFlow";
import { BASKETS } from "./fixtures";
import { renderAs } from "./render";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }), usePathname: () => "/" }));

const basket = { ...BASKETS[0], minAmount: 5 };
const open = (balance: number) => renderAs(<BuyFlow basket={basket} balance={balance} onClose={() => undefined} />);
const amountBox = () => screen.getByRole("textbox") as HTMLInputElement;
const available = () => screen.getByText("Available to spend").nextElementSibling?.textContent;

describe("Max and Available to spend agree", () => {
  it("rounds a fractional-cent balance down to the cent for both, and asks for the rest of the minimum", () => {
    open(3.189388);
    expect(available()).toBe("$3.18");
    fireEvent.click(screen.getByRole("button", { name: "Max" }));
    expect(amountBox().value).toBe("3.18");
    expect(screen.getByText("Add $1.82 more to buy.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Deposit" })).toBeInTheDocument();
  });

  it("uses an exact-cent balance as is, and Max lets you buy it", () => {
    open(12.34);
    expect(available()).toBe("$12.34");
    fireEvent.click(screen.getByRole("button", { name: "Max" }));
    expect(amountBox().value).toBe("12.34");
    expect(screen.queryByText(/more to buy/)).toBeNull();
    expect(screen.getByRole("button", { name: /^Buy \$12\.34/ })).toBeEnabled();
  });

  it("has Max off and Deposit as the next step with no cash", () => {
    open(0);
    expect(available()).toBe("$0.00");
    expect(screen.getByRole("button", { name: "Max" })).toBeDisabled();
    expect(screen.getByText("Add $5.00 more to buy.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Deposit" })).toBeInTheDocument();
  });

  it("caps both at the per-order limit and shows the total cash apart", () => {
    open(12_345.678);
    expect(available()).toBe("$10,000.00");
    expect(screen.getByText("$12,345.68 in your balance. Up to $10,000.00 per order.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Max" }));
    expect(amountBox().value).toBe("10000.00");
    expect(screen.getByRole("button", { name: /^Buy \$10,000/ })).toBeEnabled();
    fireEvent.change(amountBox(), { target: { value: "10001" } });
    expect(screen.getByText("The most per order is $10,000.00.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Buy \$10,001/ })).toBeDisabled();
  });

  it("Max only fills the amount, and switching how often keeps it", () => {
    open(42.5);
    fireEvent.click(screen.getByRole("button", { name: "Max" }));
    expect(amountBox().value).toBe("42.50");
    expect(api).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("radio", { name: "Weekly" }));
    expect(amountBox().value).toBe("42.50");
  });
});

it("prioritizes the order limit over funding when both constraints fail", () => {
  open(50);
  fireEvent.change(amountBox(), { target: { value: "10001" } });
  expect(screen.queryByRole("button", { name: "Deposit" })).toBeNull();
  expect(screen.getByText("The most per order is $10,000.00.")).toBeInTheDocument();
  expect(screen.queryByText(/more to buy/)).toBeNull();
});

it("opens the filled buy on Basescan in a new tab and leaves the receipt open", async () => {
  const txHash = "0x" + "ab".repeat(32);
  api.mockReset().mockResolvedValueOnce({
    order: {
      id: "o1", kind: "buy", status: "filled", filled: "5.00", txHash,
      legs: [{ ticker: "NVDA", amount: "5.00", shares: "0.05", price: "100.00" }],
    },
  });
  open(50);
  fireEvent.click(screen.getByRole("button", { name: /^Buy \$5/ }));
  const link = await screen.findByRole("link", { name: "View on Basescan" }, { timeout: 3000 });
  expect(link).toHaveAttribute("href", `https://basescan.org/tx/${txHash}`);
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
  expect(screen.queryByText(/View order/)).toBeNull();
  fireEvent.click(link);
  expect(screen.getByRole("button", { name: "Done" })).toBeInTheDocument();
});

it("keeps a successful purchase when scheduling fails and retries only the schedule", async () => {
  api.mockReset()
    .mockResolvedValueOnce({ order: { id: "o1", kind: "buy", status: "filled", filled: "5.00" } })
    .mockRejectedValueOnce(new Error("schedule unavailable"))
    .mockResolvedValueOnce({ recurring: [] })
    .mockResolvedValueOnce({ recurring: { id: "r1", status: "active", nextRunAt: "2026-12-21T14:30:00Z" } });
  open(50);
  fireEvent.click(screen.getByRole("radio", { name: "Weekly" }));
  fireEvent.click(screen.getByRole("button", { name: /^Buy .*every week/ }));
  const retry = await screen.findByRole("button", { name: "Retry schedule only" }, { timeout: 3000 });
  expect(screen.queryByText(/goes in/)).toBeNull();
  expect(api.mock.calls[0][1].idempotencyKey).toMatch(/^manual-feed:/);
  fireEvent.click(retry);
  expect(await screen.findByText(/goes in Mon, Dec 21/)).toBeInTheDocument();
  expect(api.mock.calls.map(([path]) => path)).toEqual(["/orders", "/recurring", "/recurring", "/recurring"]);
});
