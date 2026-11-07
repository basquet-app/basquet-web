import Link from "next/link";
import { WeightRing } from "@/components/charts/WeightRing";
import { Panel } from "@/components/data-display/Panel";
import { SectionHead } from "@/components/data-display/SectionHead";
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
      <SectionHead title="Baskets" count={positions.length} />
      <Panel>
        <div className="grid grid-cols-positions gap-4 pb-2 text-small text-ink-3">
          <span>Basket</span>
          <span className="text-right">Value</span>
          <span className="text-right">Return</span>
          <span className="text-right">Weight</span>
        </div>
        {/* Hover fills sit inset between the dividers rather than touching them. */}
        <ul className="-mx-3 -mb-3 flex flex-col">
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
      </Panel>
    </section>
  );
}
