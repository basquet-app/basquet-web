import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { cn } from "@/lib/cn";
import type { SearchHit } from "@/types/search";
import { MatchText } from "./MatchText";

type SearchResultsProps = {
  id: string;
  query: string;
  /** null while the first results load. */
  hits: SearchHit[] | null;
  active: number;
  onHover: (index: number) => void;
  onPick: () => void;
  /** Plain list inside the search window instead of a floating dropdown. */
  inline?: boolean;
};

const LABELS = { basket: "Baskets", stock: "Stocks", person: "People" } as const;
const EMPTY_LABELS = { basket: "Trending baskets", stock: "Popular stocks", person: "People" } as const;

// Search results (a dropdown, or a plain list inside the search window): grouped into Baskets and Stocks, matches in bold.
export function SearchResults({
  id,
  query,
  hits,
  active,
  onHover,
  onPick,
  inline = false,
}: SearchResultsProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        inline
          ? "-mx-2"
          : "surface-popover glass-rim absolute inset-x-0 top-full z-30 mt-2 rounded-lg",
      )}
    >
      {/* In the search window the results area keeps one height, so the window doesn't jump as you type. */}
      <div
        className={cn(
          "overflow-y-auto",
          inline ? "h-search fade-bottom pb-6 max-sm:h-search-sheet" : "max-h-popover p-1.5",
        )}
      >
        {hits === null ? null : hits.length === 0 ? (
          <p className="px-3 py-6 text-center text-small text-ink-2">
            {query ? `Nothing matches “${query}”. Try a ticker like NVDA or a basket name.` : "Search baskets, stocks and people"}
          </p>
        ) : (
          <ul id={id} role="listbox" aria-label="Search results">
            {/* Groups follow the order the search returned them in, so the closer match leads. */}
            {[...new Set(hits.map((h) => h.kind))].map((kind) => {
              const rows = hits
                .map((hit, i) => ({ hit, i }))
                .filter((r) => r.hit.kind === kind);
              return (
                <li key={kind} role="presentation">
                  <p className="px-2.5 pt-2 pb-1 text-caption font-semibold tracking-label text-ink-3 uppercase">
                    {(query ? LABELS : EMPTY_LABELS)[kind]}
                  </p>
                  <ul role="presentation">
                    {rows.map(({ hit, i }) => (
                      <li
                        key={hit.id}
                        role="option"
                        aria-selected={i === active}
                        id={`${id}-${i}`}
                      >
                        <Link
                          href={hit.href}
                          onClick={onPick}
                          onMouseEnter={() => onHover(i)}
                          className={cn(
                            "flex items-center gap-3 rounded-md px-2.5 py-1.5",
                            i === active && "bg-glass-3",
                          )}
                        >
                          {hit.kind === "person" ? <Avatar name={hit.title} src={hit.person?.avatar} size="sm" /> : <Spheres items={hit.items} size={24} />}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-control font-medium">
                              <MatchText text={hit.title} query={query} />
                            </span>
                            <span className="block truncate text-small text-ink-2">
                              {hit.caption}
                            </span>
                          </span>
                          {hit.change === undefined ? null : <Delta value={hit.change} size="sm" />}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
