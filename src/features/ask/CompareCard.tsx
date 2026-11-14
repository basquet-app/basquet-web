import { returnPeriod } from "@/lib/return-period";
import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Sparkline } from "@/components/charts/Sparkline";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";

type CompareCardProps = {
  baskets: Basket[];
};

// Baskets stacked full width under an Ask reply, so names never cut off: return always sits next to how hard it swings.
export function CompareCard({ baskets }: CompareCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col rounded-md bg-glass-2 px-3 shadow-hairline">
        {baskets.map((b) => (
          <li key={b.id} className="border-line not-first:border-t">
            <Link href={`/baskets/${b.id}`} className="flex items-center gap-3 py-3 transition-colors hover:text-lime focus-ring">
              <Spheres items={b.allocation.slice(0, 3)} size={24} />
              <span className="min-w-0 flex-1">
                <span className="block text-control font-semibold">{b.name}</span>
                <span className="block text-small text-ink-2">
                  {b.swing ? `${b.swing} swings · ` : ""}
                  {b.allocation.length} stocks
                </span>
              </span>
              <Sparkline values={b.spark} tone={b.returnPct >= 0 ? "up" : "down"} className="h-8 w-14 flex-none max-sm:hidden" />
              <span className="flex flex-none flex-col items-end">
                <Delta value={b.returnPct} size="sm" />
                <span className="text-caption text-ink-3">{returnPeriod(b)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-caption text-ink-3">Returns as of today. Past returns don’t predict future ones.</p>
    </div>
  );
}
