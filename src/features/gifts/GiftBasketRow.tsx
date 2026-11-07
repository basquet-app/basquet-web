import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Basket } from "@/types/basket";

type GiftBasketRowProps = {
  basket: Basket;
  selected: boolean;
  onSelect: () => void;
};

// One basket choice in the gift modal; same check style as the basket picker.
export function GiftBasketRow({ basket, selected, onSelect }: GiftBasketRowProps) {
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect} className="flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-left transition-colors hover:bg-glass focus-ring">
      <Spheres items={basket.allocation.slice(0, 3)} size={28} />
      <span className="min-w-0 flex-1 truncate text-control font-semibold">{basket.name}</span>
      <Delta value={basket.returnPct} size="sm" />
      <span aria-hidden className={cn("grid size-5.5 flex-none place-items-center rounded-full transition-colors", selected ? "bg-lime text-on-lime" : "border border-ink-3")}>
        {selected ? <Icon name="check" size={13} strokeWidth={2.75} /> : null}
      </span>
    </button>
  );
}
