import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { cn } from "@/lib/cn";
import type { SearchHit } from "@/services/search";

type SearchResultsProps = {
  id: string;
  query: string;
  hits: SearchHit[];
  active: number;
  onHover: (index: number) => void;
  onPick: () => void;
  /** Plain list inside the search window instead of a floating dropdown. */
  inline?: boolean;
};

export function SearchResults({ id, query, hits, active, onHover, onPick, inline = false }: SearchResultsProps) {
  return (
    <div className={inline ? "-mx-2.5" : "surface-popover glass-rim absolute inset-x-0 top-full z-30 mt-2 max-h-popover overflow-y-auto rounded-lg p-1.5"}>
      {hits.length === 0 ? (
        <p className="px-3 py-6 text-center text-small text-ink-2">No baskets or stocks match “{query}”</p>
      ) : (
        <ul id={id} role="listbox" aria-label="Search results">
          {hits.map((hit, i) => (
            <li key={hit.id} role="option" aria-selected={i === active} id={`${id}-${i}`}>
              <Link
                href={hit.href}
                onClick={onPick}
                onMouseEnter={() => onHover(i)}
                className={cn("flex items-center gap-3 rounded-md px-2.5 py-2", i === active && "bg-glass-3")}
              >
                <Spheres items={hit.items} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-control font-semibold">{hit.title}</span>
                  <span className="block truncate text-small text-ink-2">{hit.caption}</span>
                </span>
                <Delta value={hit.change} size="sm" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
