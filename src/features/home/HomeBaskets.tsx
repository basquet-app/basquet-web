import Link from "next/link";
import { Sparkline } from "@/components/charts/Sparkline";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { TextLink } from "@/components/ui/TextLink";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";
import type { PortfolioPosition } from "@/types/portfolio";

type HomeBasketsProps = {
  positions: (PortfolioPosition & { basket: Basket })[];
};

export function HomeBaskets({ positions }: HomeBasketsProps) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead title="Your baskets" action={<TextLink href="/portfolio">See all</TextLink>} />
      {/* Separators start at the basket name; hover fills sit inset between them. */}
      <ul className="glass glass-rim flex flex-col rounded-lg p-1.5">
        {positions.map(({ basket, value, returnPct }) => (
          <li key={basket.id} className="divider-inset-24 sm:divider-inset-25">
            <Link href={`/baskets/${basket.id}`} className="my-1 grid grid-cols-fill-auto items-center gap-4 rounded-md px-3 py-2 transition-colors hover:bg-glass focus-ring sm:grid-cols-my-baskets sm:gap-6 sm:px-4 sm:py-2.5">
              <span className="flex min-w-0 items-center gap-4">
                <Spheres items={basket.allocation.slice(0, 3)} size={28} />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{basket.name}</span>
                  <span className="block truncate text-small text-ink-2">
                    {basket.allocation.length} stocks<span className="max-sm:hidden"> · by {atHandle(basket.curator.handle)}</span>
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
