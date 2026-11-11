"use client";

import { useState } from "react";
import { isStatus } from "@/api/client";
import { askBasquet } from "@/services/client/ask";
import { toAskContent, type AskMessage, type RecentChat } from "./ask-replies";

type Chat = { id: string; title: string; messages: AskMessage[] };

const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
const note = (text: string): AskMessage => ({ id: newId("a"), role: "assistant", paragraphs: [text] });

async function reply(history: AskMessage[]): Promise<AskMessage> {
  try {
    const dto = await askBasquet(history.map((m) => ({ role: m.role, content: toAskContent(m) })));
    return { id: newId("a"), role: "assistant", ...dto };
  } catch (error) {
    if (isStatus(error, 503)) return note("Ask isn’t available right now. Try again a bit later.");
    if (isStatus(error, 429)) return note("That’s a lot of questions at once. Give it a minute and ask again.");
    return note("Something went wrong on our side. Try asking again.");
  }
}

// This session's chats; each question goes to POST /ask with the conversation so far.
export function useChat() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const [pending, setPending] = useState<string | null>(null);
  const messages = chats.find((c) => c.id === activeId)?.messages ?? [];

  async function ask(question: string) {
    if (pending) return;
    const id = activeId ?? newId("c");
    const history = [...messages, { id: newId("u"), role: "user" as const, paragraphs: [question] }];
    setChats((list) => [{ id, title: list.find((c) => c.id === id)?.title ?? question, messages: history }, ...list.filter((c) => c.id !== id)]);
    setActiveId(id);
    setPending(id);
    const answer = await reply(history);
    setChats((list) => list.map((c) => (c.id === id ? { ...c, messages: [...c.messages, answer] } : c)));
    setPending(null);
  }

  const recent: RecentChat[] = chats.map((c) => ({ id: c.id, title: c.title, when: "Today" }));

  return { messages, thinking: pending !== null && pending === activeId, ask, activeId, recent, open: setActiveId, reset: () => setActiveId(undefined) };
}
