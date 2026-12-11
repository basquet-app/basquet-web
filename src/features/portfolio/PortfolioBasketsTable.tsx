import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyNote } from "@/components/data-display/EmptyNote";
import Link from "next/link";
import { WeightRing } from "@/components/charts/WeightRing";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import { SellButton } from "@/features/trading/SellButton";
import { gainFromReturn } from "@/lib/returns";
import type { Basket } from "@/types/basket";
import type { PortfolioPosition } from "@/types/portfolio";

type PortfolioBasketsTableProps = {
  positions: (PortfolioPosition & { basket: Basket })[];
};

// Each basket you hold; the name link covers the row and Sell sits above it, shown on hover.
export function PortfolioBasketsTable({ positions }: PortfolioBasketsTableProps) {
  return (
    <section className="flex flex-col gap-3">
      {/* Column labels share the heading row, so there is no separate "Basket" label under "Baskets". */}
      <div className="grid grid-cols-positions items-baseline gap-4">
        <h2 className="text-title">Baskets</h2>
        <span className="text-right text-small text-ink-3">Value</span>
        <span className="text-right text-small text-ink-3">Your return</span>
        <span className="text-right text-small text-ink-3">Weight</span>
      </div>
      {/* Hover fills sit inset between the dividers rather than touching them. */}
      {positions.length ? null : <EmptyNote icon="basket" title="No baskets yet" description="Buy a basket from $5 and it shows up here with its value and return." action={<ButtonLink href="/baskets" variant="tertiary" size="sm">Explore baskets</ButtonLink>} />}
      <ul className="-mx-3 flex flex-col">
        {positions.map((p) => (
          <li key={p.basketId} className="group relative divider-inset-26">
            <div className="my-1 grid grid-cols-positions items-center gap-4 rounded-md px-3 py-2.5 transition-colors group-hover:bg-glass">
              <span className="flex min-w-0 items-center gap-3">
                <Spheres items={p.basket.allocation.slice(0, 3)} size={32} />
                <span className="min-w-0">
                  <Link href={`/baskets/${p.basketId}`} className="block truncate font-semibold after:absolute after:inset-0 after:rounded-md focus-ring">
                    {p.basket.name}
                  </Link>
                  <span className="block text-small text-ink-2">{p.basket.allocation.length} stocks</span>
                </span>
              </span>
              <span className="text-right font-semibold tabular-nums">
                <PrivateMoney value={p.value} />
              </span>
              <span className="text-right">
                <Delta value={p.returnPct} size="sm" />
              </span>
              <span className="flex items-center justify-end gap-2">
                <WeightRing value={p.weight} />
                <span className="text-small font-semibold tabular-nums">{p.weight}%</span>
              </span>
              <span className="reveal-on-hover relative z-10 flex justify-end">
                <SellButton
                  basketId={p.basketId}
                  basketName={p.basket.name}
                  stockCount={p.basket.allocation.length}
                  proceeds={p.value}
                  gain={gainFromReturn(p.value, p.returnPct)}
                  size="sm"
                />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
