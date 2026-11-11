import { SectionHead } from "@/components/data-display/SectionHead";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { RecentChat } from "./ask-replies";

type ChatContextProps = {
  recent: RecentChat[];
  /** Id of the chat on screen, or none after starting a new one. */
  activeId?: string;
  onNewChat: () => void;
  onOpen: (chat: RecentChat) => void;
};

// Ask's side column: just your chats, with a quiet way to start a new one.
export function ChatContext({ recent, activeId, onNewChat, onOpen }: ChatContextProps) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead size="sm" title="Chats" action={<Button variant="tertiary" size="sm" icon="plus" aria-label="New chat" onClick={onNewChat} disabled={!activeId} />} />
      {/* Rows bleed out evenly so titles line up with the heading while the fill keeps its padding. */}
      {recent.length ? null : <p className="text-small text-ink-2">Your chats from this visit show up here.</p>}
      <div className="-mx-4 flex flex-col">
        {recent.map((chat) => (
          <button
            key={chat.id}
            type="button"
            onClick={() => onOpen(chat)}
            aria-current={chat.id === activeId ? "true" : undefined}
            className={cn("group flex flex-col gap-0.5 rounded-md px-4 py-3 text-left transition-colors focus-ring", chat.id === activeId ? "bg-glass-2" : "hover:bg-glass")}
          >
            <span className={cn("truncate text-control transition-colors", chat.id === activeId ? "font-semibold text-ink" : "text-ink-2 group-hover:text-ink")}>{chat.title}</span>
            <span className="text-caption text-ink-3">{chat.when}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
