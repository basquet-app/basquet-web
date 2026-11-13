import { EmptyNote } from "@/components/data-display/EmptyNote";
import Link from "next/link";
import { HolderCount } from "@/components/market/HolderCount";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { TextLink } from "@/components/ui/TextLink";
import type { Basket } from "@/types/basket";

type TrendingBasketsProps = {
  baskets: Basket[];
  /** "sm" in the desktop right column; "md" when it sits among the main sections (phone Home). */
  size?: "sm" | "md";
};

// Rows mirror LeaderboardRow so the two right-column lists read as one system.
export function TrendingBaskets({ baskets, size = "sm" }: TrendingBasketsProps) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size={size} title="Trending baskets" action={<TextLink href="/baskets">See all</TextLink>} />
      {baskets.length ? null : <EmptyNote icon="trend-up" title="Nothing new to show" description="Baskets you don’t own yet show up here as they gain holders." />}
      <div className="-mx-4 flex flex-col">
        {baskets.map((b) => (
          <Link key={b.id} href={`/baskets/${b.id}`} className="flex items-center gap-3 rounded-md px-4 py-2 transition-colors hover:bg-glass focus-ring">
            <Spheres items={b.allocation.slice(0, 3)} size={24} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control font-semibold">{b.name}</span>
              <HolderCount count={b.holders} className="text-small text-ink-2" />
            </span>
            <Delta value={b.returnPct} size="sm" />
          </Link>
        ))}
      </div>
    </section>
  );
}
