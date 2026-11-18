"use client";

import { useState } from "react";
import { isStatus } from "@/api/client";
import type { AskChatSummaryDto } from "@/api/types";
import { timeAgo } from "@/lib/time-ago";
import { askBasquet, deleteAskChat, getAskChat } from "@/services/client/ask";
import { toAskContent, type AskMessage, type RecentChat } from "./ask-replies";
import { chatTitle, fromSaved } from "./ask-saved";

type Thread = { chatId?: string; messages: AskMessage[] };

const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
const note = (text: string): AskMessage => ({ id: newId("a"), role: "assistant", paragraphs: [text] });

async function reply(history: AskMessage[], chatId?: string): Promise<{ answer: AskMessage; chatId?: string }> {
  try {
    const res = await askBasquet(history.map((m) => ({ role: m.role, content: toAskContent(m) })), chatId);
    return { answer: { id: newId("a"), role: "assistant", ...res.reply }, chatId: res.chatId ?? chatId };
  } catch (error) {
    if (isStatus(error, 404)) return { answer: note("This chat was deleted. Start a new chat to keep asking.") };
    if (isStatus(error, 503)) return { answer: note("Ask isn’t available right now. Try again later.") };
    if (isStatus(error, 429)) return { answer: note("That’s a lot of questions at once. Wait a minute and ask again.") };
    return { answer: note("Something went wrong on our side. Try asking again.") };
  }
}

// Your saved chats (loaded on the server) and the one on screen; each answered question is saved to its chat by POST /ask.
export function useChat(initial: AskChatSummaryDto[]) {
  const [chats, setChats] = useState(initial);
  const [thread, setThread] = useState<Thread>({ messages: [] });
  const [busy, setBusy] = useState<"thinking" | "opening" | null>(null);

  async function ask(question: string) {
    if (busy) return;
    const history = [...thread.messages, { id: newId("u"), role: "user" as const, paragraphs: [question] }];
    setThread({ chatId: thread.chatId, messages: history });
    setBusy("thinking");
    const { answer, chatId } = await reply(history, thread.chatId);
    setThread({ chatId, messages: [...history, answer] });
    if (chatId) {
      const updatedAt = new Date().toISOString();
      setChats((list) => [{ id: chatId, title: list.find((c) => c.id === chatId)?.title ?? chatTitle(question), updatedAt }, ...list.filter((c) => c.id !== chatId)]);
    } else if (thread.chatId) setChats((list) => list.filter((c) => c.id !== thread.chatId));
    setBusy(null);
  }

  async function open(id: string) {
    if (busy || id === thread.chatId) return;
    setThread({ chatId: id, messages: [] });
    setBusy("opening");
    try {
      const chat = await getAskChat(id);
      setThread({ chatId: id, messages: chat.messages.map(fromSaved) });
    } catch (error) {
      if (isStatus(error, 404)) setChats((list) => list.filter((c) => c.id !== id));
      setThread({ messages: [] });
    }
    setBusy(null);
  }

  async function remove(id: string) {
    await deleteAskChat(id).catch((error: unknown) => {
      if (!isStatus(error, 404)) throw error;
    });
    setChats((list) => list.filter((c) => c.id !== id));
    if (thread.chatId === id && !busy) setThread({ messages: [] });
  }

  const reset = () => {
    if (!busy) setThread({ messages: [] });
  };
  const recent: RecentChat[] = chats.map((c) => ({ id: c.id, title: c.title, when: timeAgo(c.updatedAt) }));

  return { messages: thread.messages, thinking: busy === "thinking", opening: busy === "opening", ask, activeId: thread.chatId, recent, open, remove, reset };
}
