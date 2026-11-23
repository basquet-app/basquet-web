import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { BasketWizard } from "@/features/builder/BasketWizard";
import { renderAs } from "./render";

const api = vi.fn();
const toast = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => toast }));

const DRAFT = { name: "My Chips", description: "", items: [{ label: "NVDA", weight: 60 }, { label: "MU", weight: 40 }] };

// Opens the wizard on its last step (name it) and taps Create basket.
function create() {
  const onCreated = vi.fn();
  renderAs(<BasketWizard initialDraft={DRAFT} pool={[]} onCreated={onCreated} />);
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.click(screen.getByRole("button", { name: "Create basket" }));
  return onCreated;
}

beforeEach(() => {
  api.mockReset();
  toast.mockReset();
});

describe("building a basket", () => {
  it("offers the basket that already has this mix, or going back to change weights", async () => {
    api.mockRejectedValue(new ApiError(409, "basket_exists", "Chip Kings already has these stocks and weights", [], { basketId: "chip-kings", basketName: "Chip Kings" }));
    create();
    expect(await screen.findByText("This basket already exists")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open Chip Kings" })).toHaveAttribute("href", "/baskets/chip-kings");
    fireEvent.click(screen.getByRole("button", { name: "Change weights" }));
    expect(screen.getByText("Set weights")).toBeInTheDocument();
    expect(toast).not.toHaveBeenCalled();
  });

  it("shows the live basket with its share card, then opens it", async () => {
    api.mockResolvedValue({ basket: { id: "my-chips", name: "My Chips" } });
    const onCreated = create();
    expect(await screen.findByText("My Chips is live")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "The My Chips share card" }).getAttribute("src")).toContain("/baskets/my-chips/card.png");
    expect(screen.getByRole("button", { name: "Share to X" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Open basket" }));
    expect(onCreated).toHaveBeenCalled();
  });
});
