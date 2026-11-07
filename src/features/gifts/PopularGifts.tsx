import { SectionHead } from "@/components/data-display/SectionHead";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";
import { GiftButton } from "./GiftButton";

type PopularGiftsProps = {
  baskets: Basket[];
};

// Most-held baskets as ready-made gift ideas, each one tap from the modal.
export function PopularGifts({ baskets }: PopularGiftsProps) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead title="Popular to gift" />
      <ul className="flex flex-col divide-y divide-line">
        {baskets.map((b) => (
          <li key={b.id} className="flex items-center gap-3 py-3.5">
            <Spheres items={b.allocation.slice(0, 3)} size={28} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control font-semibold">{b.name}</span>
              <span className="block truncate text-small text-ink-2">{b.holders.toLocaleString("en-US")} holders</span>
            </span>
            <Delta value={b.returnPct} size="sm" />
            <GiftButton basketId={b.id} variant="tertiary" size="sm">
              Gift
            </GiftButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
