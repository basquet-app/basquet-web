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
