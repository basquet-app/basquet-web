import Link from "next/link";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

type BasketListRowProps = {
  basket: Basket;
};

// One open row on the Baskets page, laid out like Your baskets on Home; the line starts at the name.
export function BasketListRow({ basket }: BasketListRowProps) {
  return (
    <li className="divider-inset-24">
      <Link
        href={`/baskets/${basket.id}`}
        className="my-1 grid grid-cols-fill-auto items-center gap-4 rounded-md px-3 py-2 transition-colors hover:bg-glass focus-ring sm:grid-cols-my-baskets sm:gap-6 sm:py-2.5"
      >
        <span className="flex min-w-0 items-center gap-4">
          <Spheres items={basket.allocation.slice(0, 3)} size={28} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{basket.name}</span>
            {/* Tags lead the second line as lime text, so every name sits on the same line. */}
            <span className="block truncate text-small text-ink-2">
              {basket.tags?.map((t) => (
                <span key={t.label}>
                  <span className="font-semibold text-lime">{t.label}</span> ·{" "}
                </span>
              ))}
              {atHandle(basket.curator.handle)} · {basket.allocation.length} stocks
            </span>
          </span>
        </span>
        <Sparkline values={basket.spark} className="h-9 max-sm:hidden" />
        <span className="flex flex-col items-end">
          <Delta value={basket.returnPct} size="sm" />
          <span className="text-caption text-ink-3">{basket.period}</span>
        </span>
      </Link>
    </li>
  );
}
