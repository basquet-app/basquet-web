import Link from "next/link";
import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";

type CompareCardProps = {
  baskets: [Basket, Basket];
};

const ROWS: { label: string; value: (b: Basket) => ReactNode }[] = [
  { label: "Return", value: (b) => <Delta value={b.returnPct} size="sm" period={b.period} /> },
  { label: "Swings", value: (b) => b.swing ?? "–" },
  { label: "Stocks", value: (b) => b.allocation.length },
  { label: "Holders", value: (b) => b.holders.toLocaleString("en-US") },
];

// Two baskets side by side under an Ask reply, so the numbers in the text are easy to scan.
export function CompareCard({ baskets }: CompareCardProps) {
  return (
    <div className="grid grid-cols-compare gap-x-4 rounded-md bg-glass-2 p-4 text-small shadow-hairline">
      <span />
      {baskets.map((b) => (
        <Link key={b.id} href={`/baskets/${b.id}`} className="flex min-w-0 flex-col gap-2 rounded-sm pb-3 transition-colors hover:text-lime focus-ring">
          <Spheres items={b.allocation.slice(0, 3)} size={24} />
          <span className="truncate text-control font-semibold">{b.name}</span>
        </Link>
      ))}
      {ROWS.map((row) => (
        <div key={row.label} className="col-span-3 grid grid-cols-subgrid border-t border-line py-2">
          <span className="text-ink-2">{row.label}</span>
          {baskets.map((b) => (
            <span key={b.id} className="font-semibold tabular-nums">
              {row.value(b)}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
