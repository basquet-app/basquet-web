import { renderHook, act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { useChat } from "@/features/ask/useChat";

const askBasquet = vi.fn();
vi.mock("@/services/client/ask", () => ({ askBasquet: (...a: unknown[]) => askBasquet(...a) }));

beforeEach(() => askBasquet.mockReset());

describe("Ask", () => {
  it("sends the conversation and shows the reply with its plan", async () => {
    askBasquet.mockResolvedValue({ takeaway: "It holds chips.", points: ["NVDA", "MU"], paragraphs: [], plan: { basketId: "chip-kings", amount: 10, cadence: "weekly" } });
    const { result } = renderHook(() => useChat());
    await act(() => result.current.ask("What's in Chip Kings?"));
    expect(askBasquet).toHaveBeenCalledWith([{ role: "user", content: "What's in Chip Kings?" }]);
    expect(result.current.messages.at(-1)).toMatchObject({ role: "assistant", takeaway: "It holds chips.", plan: { cadence: "weekly" } });
    expect(result.current.recent).toEqual([expect.objectContaining({ title: "What's in Chip Kings?" })]);
  });

  it("says Ask isn't available when the backend has no model (503)", async () => {
    askBasquet.mockRejectedValueOnce(new ApiError(503, "ask_unavailable", ""));
    const { result } = renderHook(() => useChat());
    await act(() => result.current.ask("Hi"));
    expect(result.current.messages.at(-1)?.paragraphs[0]).toMatch(/Ask isn’t available right now/);
  });
});
