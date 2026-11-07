import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import type { Basket } from "@/types/basket";

type ChatContextProps = {
  basket?: Basket;
};

// What the chat is about: one basket row and a short note, no card.
export function ChatContext({ basket }: ChatContextProps) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-small font-medium text-ink-2">In this chat</h2>
      {basket ? (
        <Link href={`/baskets/${basket.id}`} className="-mx-2 flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-glass focus-ring">
          <Spheres items={basket.allocation.slice(0, 3)} size={28} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-control font-semibold">{basket.name}</span>
            <span className="block text-small text-ink-2">{basket.allocation.length} stocks</span>
          </span>
          <Delta value={basket.returnPct} size="sm" />
          <Icon name="chevron-right" size={16} className="text-ink-3" />
        </Link>
      ) : null}
      <p className="mt-2 text-small text-ink-3">Ask explains baskets, stocks and your portfolio. It can’t place trades without you confirming.</p>
    </section>
  );
}
