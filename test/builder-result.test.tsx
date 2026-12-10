import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { BasketWizard } from "@/features/builder/BasketWizard";
import { renderAs } from "./render";

const api = vi.fn();
const toast = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
const push = vi.fn();
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => toast }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, refresh: vi.fn() }), usePathname: () => "/" }));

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
  push.mockReset();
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

  it("opens the new basket's page so the first buy is one tap away", async () => {
    api.mockResolvedValue({ basket: { id: "my-chips", name: "My Chips" } });
    const onCreated = create();
    await vi.waitFor(() => expect(push).toHaveBeenCalledWith("/baskets/my-chips"));
    expect(onCreated).toHaveBeenCalled();
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ kind: "ok", title: "My Chips is live" }));
  });
});
