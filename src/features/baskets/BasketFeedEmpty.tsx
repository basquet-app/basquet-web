import { HolderCount } from "@/components/market/HolderCount";
import { Avatar } from "@/components/ui/Avatar";
import type { Person } from "@/types/person";
import { FeedEmptyArt } from "./FeedEmptyArt";

type BasketFeedEmptyProps = {
  basketName: string;
  holders: Person[];
  holderCount: number;
};

// Compact empty feed: small art, one line, and a few faces of people who already hold the basket.
export function BasketFeedEmpty({ basketName, holders, holderCount }: BasketFeedEmptyProps) {
  return (
    <div className="flex flex-col items-center gap-3 py-10 text-center">
      <FeedEmptyArt />
      <h3 className="text-section">No posts yet</h3>
      <p className="max-w-85 text-ink-2">Trades and notes about {basketName} show up here.</p>
      <div className="mt-1 flex items-center gap-2 text-small text-ink-2">
        <span className="flex">
          {holders.map((h) => (
            <Avatar key={h.handle} name={h.name} size="sm" className="ring-bg not-first:-ml-1.5" />
          ))}
        </span>
        <HolderCount count={holderCount} />
      </div>
    </div>
  );
}
