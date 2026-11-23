import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { RebalanceDialog } from "@/features/rebalance/RebalanceDialog";
import { BoughtDialog } from "@/features/trading/BoughtDialog";
import { renderAs } from "./render";

const api = vi.fn();
const toast = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => toast }));

beforeEach(() => {
  api.mockReset();
  toast.mockReset();
});

describe("share after a buy", () => {
  it("posts the trade and shares its /p/:id page instead of the basket", async () => {
    const tab = { opener: {}, location: { href: "" } };
    vi.spyOn(window, "open").mockReturnValue(tab as unknown as Window);
    api.mockResolvedValue({ post: { id: "post-1" } });
    renderAs(<BoughtDialog open onClose={vi.fn()} basketName="Chip Kings" amount={25} stockCount={2} basketId="chip-kings" orderId="o1" />);
    fireEvent.click(screen.getByRole("button", { name: "Share to X" }));
    await waitFor(() => expect(tab.location.href).toContain(encodeURIComponent("/p/post-1")));
    expect(api).toHaveBeenCalledWith("/posts", expect.objectContaining({ body: { action: "Bought", subject: { type: "basket", id: "chip-kings" }, body: "", orderId: "o1" } }));
    expect(tab.opener).toBeNull();
  });
});

describe("rebalance dialog", () => {
  const rows = [
    { ticker: "NVDA", actualBps: 6600, targetBps: 6000 },
    { ticker: "MU", actualBps: 3400, targetBps: 4000 },
  ];

  it("previews roughly what moves and what each stock sells or buys", () => {
    renderAs(<RebalanceDialog open onClose={vi.fn()} basketId="chip-kings" basketName="Chip Kings" rows={rows} value={200} title="Rebalance now?" description="" />);
    expect(screen.getByText(/^About \$12\.00 moves between stocks/)).toBeInTheDocument();
    expect(screen.getByText("Sell $12.00")).toBeInTheDocument();
    expect(screen.getByText("Buy $12.00")).toBeInTheDocument();
  });

  it("reads on_target as good news", async () => {
    api.mockRejectedValue(new ApiError(422, "on_target", "Already on target"));
    const onClose = vi.fn();
    renderAs(<RebalanceDialog open onClose={onClose} basketId="chip-kings" basketName="Chip Kings" rows={rows} value={200} title="Rebalance now?" description="" />);
    fireEvent.click(screen.getByRole("button", { name: "Rebalance Chip Kings" }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ kind: "ok", title: "Already close enough, nothing traded" })));
    expect(onClose).toHaveBeenCalled();
  });
});
