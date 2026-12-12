import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BuyPanel } from "@/features/trading/BuyPanel";
import { BASKETS } from "./fixtures";
import { renderAs } from "./render";

vi.mock("@/api/browser", () => ({ api: vi.fn() }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }), usePathname: () => "/" }));

const basket = BASKETS[0];
const panel = (held: number) => renderAs(<BuyPanel basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} balance={50} held={held} minAmount={5} basket={basket} />);
const amount = () => screen.getByLabelText(/^(Spend|Sell)$/) as HTMLInputElement;
const slideTo = (percent: number) => fireEvent.change(screen.getByRole("slider"), { target: { value: String(percent) } });

describe("Trading from the basket panel", () => {
  it("offers One time, Weekly and Monthly only when buying, and the slider at 100% sells everything you hold", () => {
    panel(20);
    expect(screen.getByRole("radio", { name: "Weekly" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
    expect(screen.queryByRole("radio", { name: "Weekly" })).toBeNull();
    expect(screen.queryByRole("radio", { name: "One time" })).toBeNull();
    slideTo(100);
    expect(amount().value).toBe("20.00");
  });

  it("swaps between buying and selling with the button between the fields", () => {
    panel(20);
    fireEvent.click(screen.getByRole("button", { name: "Switch to selling" }));
    expect(screen.getByRole("radio", { name: "Sell" })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Switch to buying" }));
    expect(screen.getByRole("radio", { name: "Buy" })).toBeChecked();
  });
});

it("100% rounds a fractional holding down to the cent", () => {
  panel(5.4537);
  fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
  slideTo(100);
  expect(amount().value).toBe("5.45");
});

it("sells any amount, with no basket minimum", () => {
  panel(4.3349);
  fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
  fireEvent.change(amount(), { target: { value: "1.5" } });
  expect(screen.queryByText(/minimum/i)).toBeNull();
  expect(screen.getByRole("button", { name: /^Sell \$1\.5/ })).toBeEnabled();
});

it("respects the desktop Max and per-order limit before suggesting a deposit", () => {
  panel(13.72);
  fireEvent.click(screen.getByRole("button", { name: "Max" }));
  expect(amount().value).toBe("50.00");
  fireEvent.change(amount(), { target: { value: "10001" } });
  expect(screen.queryByRole("button", { name: "Deposit" })).toBeNull();
  expect(screen.getByText("The most per order is $10,000.00.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
  fireEvent.click(screen.getByRole("button", { name: "Max" }));
  expect(amount().value).toBe("13.72");
});
