import type { Basket } from "@/types/basket";
import { BasketListRow } from "./BasketListRow";

// Baskets as open rows under a column header: the Baskets page and an empty Home both list them this way.
export function BasketList({ baskets }: { baskets: Basket[] }) {
  return (
    <div className="-mx-3 flex flex-col">
      <div className="hidden grid-cols-basket-list gap-6 px-3 text-small text-ink-3 sm:grid">
        <span>Basket</span>
        <span className="text-right">Holders</span>
        <span />
        <span className="text-right">1Y return</span>
      </div>
      <ul className="flex flex-col">
        {baskets.map((b) => (
          <BasketListRow key={b.id} basket={b} />
        ))}
      </ul>
    </div>
  );
}
