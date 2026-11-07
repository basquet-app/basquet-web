import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Basket } from "@/types/basket";
import type { RecentChat } from "./ask-replies";

type ChatContextProps = {
  basket?: Basket;
  recent: RecentChat[];
  /** Id of the chat on screen, or none after starting a new one. */
  activeId?: string;
  onNewChat: () => void;
  onOpen: (chat: RecentChat) => void;
};

// Ask's side column: start a new chat, what this chat is about, and earlier chats.
export function ChatContext({ basket, recent, activeId, onNewChat, onOpen }: ChatContextProps) {
  return (
    <div className="flex flex-col gap-8">
      <Button variant="tertiary" icon="plus" block onClick={onNewChat} disabled={!activeId}>
        New chat
      </Button>
      {basket && activeId ? (
        <section className="flex flex-col gap-2">
          <h2 className="text-small font-medium text-ink-2">In this chat</h2>
          <Link href={`/baskets/${basket.id}`} className="-mx-2 flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-glass focus-ring">
            <Spheres items={basket.allocation.slice(0, 3)} size={28} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control font-semibold">{basket.name}</span>
              <span className="block text-small text-ink-2">{basket.allocation.length} stocks</span>
            </span>
            <Delta value={basket.returnPct} size="sm" />
            <Icon name="chevron-right" size={16} className="text-ink-3" />
          </Link>
        </section>
      ) : null}
      <section className="flex flex-col gap-1">
        <h2 className="mb-1 text-small font-medium text-ink-2">Recent</h2>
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
      </section>
      <p className="text-small text-ink-3">Ask explains baskets, stocks and your portfolio. It can’t place trades without you confirming.</p>
    </div>
  );
}
