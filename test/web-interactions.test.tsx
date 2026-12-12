import { Activity } from "react";
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Dialog } from "@/components/dialogs/Dialog";
import { DepositFlow } from "@/components/wallet/DepositFlow";
import { useSearch } from "@/hooks/useSearch";
import { useChat } from "@/features/ask/useChat";
import { renderAs } from "./render";

const search = vi.fn();
const ask = vi.fn();
vi.mock("@/services/client/search", () => ({ searchCatalog: (q: string) => search(q) }));
vi.mock("@/services/client/ask", () => ({ askBasquet: (...args: unknown[]) => ask(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

describe("web interaction regressions", () => {
  it("closes the native dialog when a route becomes hidden", () => {
    const tree = (visible: boolean) => (
      <Activity mode={visible ? "visible" : "hidden"}>
        <Dialog open onClose={vi.fn()} label="Search">Results</Dialog>
      </Activity>
    );
    const { rerender } = render(tree(true));
    const dialog = screen.getByRole("dialog") as HTMLDialogElement;
    expect(dialog.open).toBe(true);
    rerender(tree(false));
    expect(dialog.open).toBe(false);
  });

  it("never exposes the previous search results for a new query", async () => {
    vi.useFakeTimers();
    try {
      search.mockImplementation(async (q: string) => [{ title: q }]);
      const { result, rerender } = renderHook((q: string) => useSearch(q, true), { initialProps: "NVDA" });
      await act(() => vi.advanceTimersByTimeAsync(200));
      expect(result.current?.[0].title).toBe("NVDA");
      rerender("Chip Kings");
      expect(result.current).toBeNull();
      await act(() => vi.advanceTimersByTimeAsync(200));
      expect(result.current?.[0].title).toBe("Chip Kings");
    } finally {
      vi.useRealTimers();
    }
  });

  it("withholds funding instructions until an address exists", () => {
    renderAs(<DepositFlow>{open => <button onClick={open}>Fund</button>}</DepositFlow>);
    fireEvent.click(screen.getByText("Fund"));
    expect(screen.getByText(/still being set up/)).toBeInTheDocument();
    expect(screen.queryByText(/Send USDC on Base/)).toBeNull();
    expect(screen.queryByText("or")).toBeNull();
    expect(screen.getByRole("link", { name: "Get help" })).toBeInTheDocument();
  });

  it("retries the original question without adding the failure to the prompt", async () => {
    ask.mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce({ reply: { paragraphs: ["Answer"] } });
    const { result } = renderHook(() => useChat([]));
    await act(() => result.current.ask("How do gifts work?"));
    await act(() => result.current.retry!());
    expect(ask.mock.calls[1]).toEqual(ask.mock.calls[0]);
    expect(result.current.messages).toHaveLength(2);
    expect(result.current.retry).toBeUndefined();
  });
});
