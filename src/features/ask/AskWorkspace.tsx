"use client";

import { useState } from "react";
import { TwoColumn } from "@/components/layout/TwoColumn";
import type { Basket } from "@/types/basket";
import { ASK_RECENT, type RecentChat } from "./ask-replies";
import { AskThread } from "./AskThread";
import { ChatContext } from "./ChatContext";
import { useChat } from "./useChat";

type AskWorkspaceProps = {
  /** Baskets the conversation can show as cards (plans, comparisons). */
  baskets: Basket[];
  /** The basket the open chat is about. */
  focusId: string;
};

// Conversation and side column share one chat, so New chat and Recent drive the thread.
export function AskWorkspace({ baskets, focusId }: AskWorkspaceProps) {
  const chat = useChat();
  const [activeId, setActiveId] = useState<string | undefined>(ASK_RECENT[0]?.id);

  function newChat() {
    chat.reset();
    setActiveId(undefined);
  }

  function open(recent: RecentChat) {
    if (recent.id === activeId) return;
    chat.reset();
    setActiveId(recent.id);
    chat.ask(recent.title);
  }

  return (
    <TwoColumn
      mobileRail="hidden"
      stickyRail
      railWidth="xs"
      airy
      main={<AskThread chat={chat} baskets={baskets} onNewChat={newChat} />}
      rail={<ChatContext basket={baskets.find((b) => b.id === focusId)} recent={ASK_RECENT} activeId={activeId} onNewChat={newChat} onOpen={open} />}
    />
  );
}
