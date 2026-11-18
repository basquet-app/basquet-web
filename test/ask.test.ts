import { renderHook, act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { useChat } from "@/features/ask/useChat";

const askBasquet = vi.fn();
const getAskChat = vi.fn();
const deleteAskChat = vi.fn();
vi.mock("@/services/client/ask", () => ({
  askBasquet: (...a: unknown[]) => askBasquet(...a),
  getAskChat: (...a: unknown[]) => getAskChat(...a),
  deleteAskChat: (...a: unknown[]) => deleteAskChat(...a),
}));

const CHAT = "11111111-1111-4111-8111-111111111111";
const saved = { id: CHAT, title: "What's in Chip Kings?", updatedAt: new Date().toISOString() };
const chipReply = { takeaway: "It holds chips.", points: ["NVDA", "MU"], paragraphs: [], plan: { basketId: "chip-kings", amount: 10, cadence: "weekly" } };

beforeEach(() => {
  askBasquet.mockReset();
  getAskChat.mockReset();
  deleteAskChat.mockReset();
});

describe("Ask", () => {
  it("sends the conversation, shows the reply, and lists the new saved chat first", async () => {
    askBasquet.mockResolvedValue({ reply: chipReply, chatId: CHAT });
    const { result } = renderHook(() => useChat([]));
    await act(() => result.current.ask("What's in Chip Kings?"));
    expect(askBasquet).toHaveBeenCalledWith([{ role: "user", content: "What's in Chip Kings?" }], undefined);
    expect(result.current.messages.at(-1)).toMatchObject({ role: "assistant", takeaway: "It holds chips.", plan: { cadence: "weekly" } });
    expect(result.current.activeId).toBe(CHAT);
    expect(result.current.recent).toEqual([expect.objectContaining({ id: CHAT, title: "What's in Chip Kings?", when: "now" })]);
  });

  it("opens a saved chat and continues it with its id", async () => {
    getAskChat.mockResolvedValue({ ...saved, messages: [{ role: "user", content: { text: "What's in Chip Kings?" } }, { role: "assistant", content: chipReply }] });
    askBasquet.mockResolvedValue({ reply: { takeaway: "Riskier.", points: [], paragraphs: [] }, chatId: CHAT });
    const { result } = renderHook(() => useChat([saved]));
    await act(() => result.current.open(CHAT));
    expect(result.current.messages.map((m) => m.role)).toEqual(["user", "assistant"]);
    expect(result.current.messages[0]?.paragraphs).toEqual(["What's in Chip Kings?"]);
    await act(() => result.current.ask("Which is riskier?"));
    expect(askBasquet).toHaveBeenLastCalledWith(expect.arrayContaining([{ role: "user", content: "Which is riskier?" }]), CHAT);
    expect(result.current.messages).toHaveLength(4);
  });

  it("deletes a chat and clears it from the screen", async () => {
    getAskChat.mockResolvedValue({ ...saved, messages: [] });
    deleteAskChat.mockResolvedValue(undefined);
    const { result } = renderHook(() => useChat([saved]));
    await act(() => result.current.open(CHAT));
    await act(() => result.current.remove(CHAT));
    expect(deleteAskChat).toHaveBeenCalledWith(CHAT);
    expect(result.current.recent).toEqual([]);
    expect(result.current.activeId).toBeUndefined();
  });

  it("says Ask isn't available when the backend has no model (503)", async () => {
    askBasquet.mockRejectedValueOnce(new ApiError(503, "ask_unavailable", ""));
    const { result } = renderHook(() => useChat([]));
    await act(() => result.current.ask("Hi"));
    expect(result.current.messages.at(-1)?.paragraphs[0]).toMatch(/Ask isn’t available right now/);
    expect(result.current.recent).toEqual([]);
  });
});
