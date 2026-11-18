"use client";

import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { RecentChat } from "./ask-replies";
import { DeleteChatDialog } from "./DeleteChatDialog";

type ChatContextProps = {
  recent: RecentChat[];
  /** Id of the chat on screen, or none after starting a new one. */
  activeId?: string;
  onNewChat: () => void;
  onOpen: (chat: RecentChat) => void;
  onDelete: (id: string) => Promise<void>;
};

// Ask's side column: your saved chats, with a quiet way to start a new one and a delete on hover.
export function ChatContext({ recent, activeId, onNewChat, onOpen, onDelete }: ChatContextProps) {
  const [deleting, setDeleting] = useState<RecentChat | null>(null);
  return (
    <section className="flex flex-col gap-3">
      <SectionHead size="sm" title="Chats" action={<Button variant="tertiary" size="sm" icon="plus" aria-label="New chat" onClick={onNewChat} disabled={!activeId} />} />
      {recent.length ? null : <p className="text-small text-ink-2">Your chats show up here.</p>}
      {/* Rows bleed out evenly so titles line up with the heading while the fill keeps its padding. */}
      <div className="-mx-4 flex flex-col">
        {recent.map((chat) => {
          const active = chat.id === activeId;
          return (
            <div key={chat.id} className={cn("group relative rounded-md transition-colors", active ? "bg-glass-2" : "hover:bg-glass")}>
              <button
                type="button"
                onClick={() => onOpen(chat)}
                aria-current={active ? "true" : undefined}
                className="flex w-full flex-col gap-0.5 rounded-md py-3 pr-12 pl-4 text-left focus-ring"
              >
                <span className={cn("truncate text-control transition-colors", active ? "font-semibold text-ink" : "text-ink-2 group-hover:text-ink")}>{chat.title}</span>
                <span className="text-caption text-ink-3">{chat.when}</span>
              </button>
              <Button
                variant="ghost"
                size="sm"
                icon="trash"
                aria-label={`Delete “${chat.title}”`}
                onClick={() => setDeleting(chat)}
                className="absolute top-1/2 right-2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 max-lg:opacity-100"
              />
            </div>
          );
        })}
      </div>
      <DeleteChatDialog chat={deleting} onClose={() => setDeleting(null)} onDelete={onDelete} />
    </section>
  );
}
