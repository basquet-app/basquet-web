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
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-section">Chats</h2>
        <Button variant="ghost" size="sm" icon="plus" onClick={onNewChat} disabled={!activeId} className="-mr-3 text-ink-2">
          New
        </Button>
      </div>
      <div className="flex flex-col">
        {recent.map((chat) => (
          <button
            key={chat.id}
            type="button"
            onClick={() => onOpen(chat)}
            aria-current={chat.id === activeId ? "true" : undefined}
            className={cn("-mx-2 flex items-baseline justify-between gap-3 rounded-md px-2 py-2 text-left transition-colors focus-ring", chat.id === activeId ? "bg-glass-2" : "hover:bg-glass")}
          >
            <span className={cn("min-w-0 truncate text-control", chat.id === activeId ? "font-semibold text-ink" : "text-ink-2")}>{chat.title}</span>
            <span className="flex-none text-caption text-ink-3">{chat.when}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
