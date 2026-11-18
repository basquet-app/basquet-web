"use client";

import { TwoColumn } from "@/components/layout/TwoColumn";
import type { AskChatSummaryDto } from "@/api/types";
import type { Basket } from "@/types/basket";
import { AskThread } from "./AskThread";
import { ChatContext } from "./ChatContext";
import { useChat } from "./useChat";

type AskWorkspaceProps = {
  /** Baskets the conversation can show as cards (plans, comparisons). */
  baskets: Basket[];
  /** Your saved chats, newest first. */
  chats: AskChatSummaryDto[];
};

// Conversation and side column share one chat, so New chat and Chats drive the thread.
export function AskWorkspace({ baskets, chats }: AskWorkspaceProps) {
  const chat = useChat(chats);
  return (
    <TwoColumn
      mobileRail="hidden"
      airy
      main={<AskThread chat={chat} baskets={baskets} onNewChat={chat.reset} />}
      rail={<ChatContext recent={chat.recent} activeId={chat.activeId} onNewChat={chat.reset} onOpen={(c) => chat.open(c.id)} onDelete={chat.remove} />}
    />
  );
}
