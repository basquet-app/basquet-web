"use client";

import { useRef, useState } from "react";
import { simulateRequest } from "@/lib/simulate";
import { ASK_HISTORY, dummyReply, type AskMessage } from "./ask-replies";

const REPLY_DELAY_MS = 900;

export function useChat() {
  const [messages, setMessages] = useState<AskMessage[]>(ASK_HISTORY);
  const [thinking, setThinking] = useState(false);
  // Bumped on reset so a reply that lands after "New chat" is dropped
  const session = useRef(0);

  async function ask(question: string) {
    if (thinking) return;
    const current = session.current;
    setMessages((list) => [...list, { id: `u-${Date.now()}`, role: "user", paragraphs: [question] }]);
    setThinking(true);
    await simulateRequest(REPLY_DELAY_MS);
    if (session.current !== current) return;
    setThinking(false);
    setMessages((list) => [...list, dummyReply(question)]);
  }

  function reset() {
    session.current += 1;
    setThinking(false);
    setMessages([]);
  }

  return { messages, thinking, ask, reset };
}
