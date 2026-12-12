import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { MyPostsProvider } from "@/features/feed/MyPostsProvider";
import { ME } from "./fixtures";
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
  it("opens X without publishing, then uses the post URL after an explicit Feed share", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    api.mockResolvedValue({ post: { id: "post-1" } });
    renderAs(<MyPostsProvider me={ME} baskets={[]}>
      <BoughtDialog open onClose={vi.fn()} basketName="Chip Kings" amount={25} stockCount={2} basketId="chip-kings" orderId="o1" />
    </MyPostsProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    fireEvent.click(screen.getByRole("button", { name: "Share to X" }));
    expect(open.mock.calls[0][0]).toContain(encodeURIComponent("/baskets/chip-kings"));
    expect(api).not.toHaveBeenCalledWith("/posts", expect.anything());
    fireEvent.click(screen.getByRole("button", { name: "Post to Feed" }));
    await screen.findByText("Posted to Feed");
    expect(api).toHaveBeenCalledWith("/posts", expect.objectContaining({ body: { action: "Bought", subject: { type: "basket", id: "chip-kings" }, body: "", orderId: "o1" } }));
    fireEvent.click(screen.getByRole("button", { name: "Share to X" }));
    expect(open.mock.calls[1][0]).toContain(encodeURIComponent("/p/post-1"));
    open.mockRestore();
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
