import Link from "next/link";
import { WeightRing } from "@/components/charts/WeightRing";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import type { Basket } from "@/types/basket";
import type { PortfolioPosition } from "@/types/portfolio";

type PortfolioBasketsTableProps = {
  positions: (PortfolioPosition & { basket: Basket })[];
};

export function PortfolioBasketsTable({
  positions,
}: PortfolioBasketsTableProps) {
  return (
    <section className="flex flex-col gap-3">
      {/* Column labels share the heading row, so there is no separate "Basket" label under "Baskets". */}
      <div className="grid grid-cols-positions items-baseline gap-4">
        <h2 className="text-title">Baskets</h2>
        <span className="text-right text-small text-ink-3">Value</span>
        <span className="text-right text-small text-ink-3">Return</span>
        <span className="text-right text-small text-ink-3">Weight</span>
      </div>
      <div>
        {/* Hover fills sit inset between the dividers rather than touching them. */}
        <ul className="-mx-3 flex flex-col">
          {positions.map((p) => (
            <li
              key={p.basketId}
              className="not-first:border-t not-first:border-line"
            >
              <Link
                href={`/baskets/${p.basketId}`}
                className="group my-1 grid grid-cols-positions items-center gap-4 rounded-md px-3 py-2.5 transition-colors hover:bg-glass focus-ring"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Spheres items={p.basket.allocation.slice(0, 3)} size={32} />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">
                      {p.basket.name}
                    </span>
                    <span className="block text-small text-ink-2">
                      {p.basket.allocation.length} stocks
                    </span>
                  </span>
                </span>
                <span className="text-right font-semibold tabular-nums">
                  <PrivateMoney value={p.value} />
                </span>
                <span className="text-right">
                  <Delta
                    value={p.returnPct}
                    size="sm"
                    period={p.basket.period}
                  />
                </span>
                <span className="flex items-center justify-end gap-2">
                  <WeightRing value={p.weight} />
                  <span className="text-small font-semibold tabular-nums">
                    {p.weight}%
                  </span>
                </span>
                <Icon
                  name="chevron-right"
                  size={18}
                  className="text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
