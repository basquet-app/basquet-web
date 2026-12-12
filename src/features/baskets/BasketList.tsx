import type { Basket } from "@/types/basket";
import { BasketListRow } from "./BasketListRow";

// Baskets as open rows under a column header: the Baskets page and an empty Home both list them this way.
export function BasketList({ baskets }: { baskets: Basket[] }) {
  return (
    <div className="@container -mx-3 flex flex-col">
      <div className="mb-1 hidden grid-cols-basket-list gap-3 @min-[740px]:gap-6 rounded-xs bg-surface px-3 py-2.5 text-caption font-medium text-ink-2 sm:grid">
        <span>Basket</span>
        <span className="text-right">Holders</span>
        <span className="text-center">Trend</span>
        <span className="text-right">Return</span>
      </div>
      <ul className="flex flex-col">
        {baskets.map((b) => (
          <BasketListRow key={b.id} basket={b} />
        ))}
      </ul>
    </div>
  );
}
