import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";

type CompareCardProps = {
  baskets: [Basket, Basket];
};

// Two baskets side by side under an Ask reply: return and how hard each one swings.
export function CompareCard({ baskets }: CompareCardProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {baskets.map((b) => (
        <Link key={b.id} href={`/baskets/${b.id}`} className="flex min-w-0 flex-col gap-3 rounded-md bg-glass-2 p-4 shadow-hairline transition-colors hover:bg-glass-3 focus-ring">
          <span className="flex min-w-0 items-center gap-2.5">
            <Spheres items={b.allocation.slice(0, 3)} size={24} />
            <span className="truncate text-control font-semibold">{b.name}</span>
          </span>
          <span className="flex flex-col gap-0.5 text-small">
            <Delta value={b.returnPct} size="sm" period={b.period} />
            {b.swing ? <span className="text-ink-2">{b.swing} swings</span> : null}
          </span>
        </Link>
      ))}
    </div>
  );
}
