import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BuyPanel } from "@/features/trading/BuyPanel";
import { BASKETS } from "./fixtures";
import { renderAs } from "./render";

vi.mock("@/api/browser", () => ({ api: vi.fn() }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }), usePathname: () => "/" }));

const basket = BASKETS[0];

describe("Selling from the basket panel", () => {
  it("offers One time, Weekly and Monthly only when buying, and Max sells everything you hold", () => {
    renderAs(<BuyPanel basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} balance={50} held={20} minAmount={5} basket={basket} />);
    expect(screen.getByRole("radio", { name: "Weekly" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
    expect(screen.queryByRole("radio", { name: "Weekly" })).toBeNull();
    expect(screen.queryByRole("radio", { name: "One time" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Max" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("20.00");
    fireEvent.click(screen.getByRole("radio", { name: "Buy" }));
    expect(screen.getByRole("radio", { name: "Weekly" })).toBeInTheDocument();
  });
});

it("Max rounds a fractional holding down to the cent", () => {
  renderAs(<BuyPanel basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} balance={50} held={5.4537} minAmount={5} basket={basket} />);
  fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
  fireEvent.click(screen.getByRole("button", { name: "Max" }));
  expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("5.45");
});

it("sells any amount, with no basket minimum", () => {
  renderAs(<BuyPanel basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} balance={50} held={4.3349} minAmount={5} basket={basket} />);
  fireEvent.click(screen.getByRole("radio", { name: "Sell" }));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "1.5" } });
  expect(screen.queryByText(/minimum/i)).toBeNull();
  expect(screen.getByRole("button", { name: /^Sell \$1\.5/ })).toBeEnabled();
});
