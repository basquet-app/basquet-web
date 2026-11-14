import Link from "next/link";
import { Sparkline } from "@/components/charts/Sparkline";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { TextLink } from "@/components/ui/TextLink";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import type { Basket } from "@/types/basket";
import { makerHandle } from "@/lib/curated";
import { pct, SHOW_DRIFT_BPS } from "@/lib/drift";
import type { PortfolioPosition } from "@/types/portfolio";

type HomeBasketsProps = {
  positions: (PortfolioPosition & { basket: Basket })[];
};

export function HomeBaskets({ positions }: HomeBasketsProps) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead title="Your baskets" action={<TextLink href="/portfolio">See all</TextLink>} />
      {/* Separators start at the basket name; hover fills sit inset between them. */}
      <ul className="-mx-3 flex flex-col">
        {positions.map(({ basket, value, returnPct, driftBps }) => (
          <li key={basket.id} className="divider-inset-24">
            <Link href={`/baskets/${basket.id}`} className="my-1 grid grid-cols-fill-auto items-center gap-4 rounded-md px-3 py-2 transition-colors hover:bg-glass focus-ring sm:grid-cols-my-baskets sm:gap-6 sm:py-2.5">
              <span className="flex min-w-0 items-center gap-4">
                <Spheres items={basket.allocation.slice(0, 3)} size={28} />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{basket.name}</span>
                  <span className="block truncate text-small text-ink-2">
                    {basket.allocation.length} stocks{makerHandle(basket) ? <span className="max-sm:hidden"> · by {makerHandle(basket)}</span> : null}
                    {(driftBps ?? 0) >= SHOW_DRIFT_BPS ? <span className="text-lime"> · {pct(driftBps ?? 0)} off target</span> : null}
                  </span>
                </span>
              </span>
              <Sparkline values={basket.spark} tone={returnPct >= 0 ? "up" : "down"} className="h-9 max-sm:hidden" />
              <span className="flex flex-col items-end">
                <span className="font-semibold tabular-nums">
                  <PrivateMoney value={value} />
                </span>
                <Delta value={returnPct} size="sm" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
