import type { AllocationItem } from "@/types/stock";
import { StockIcon } from "./StockIcon";

// Keep the same footprint for one, two or three logos so the names line up.
export function BasketMark({ items }: { items: AllocationItem[] }) {
  return (
    <span aria-hidden className="basket-mark" data-count={Math.min(items.length, 3)}>
      {items.slice(0, 3).map(({ label, color }) => (
        <StockIcon key={label} ticker={label} color={color} size={28} />
      ))}
    </span>
  );
}

// A larger version for the detail header. The full stock list stays below the chart.
export function BasketFan({ items }: { items: AllocationItem[] }) {
  return (
    <span className="basket-fan" aria-hidden data-count={Math.min(items.length, 3)}>
      {items.slice(0, 3).map(({ label, color }, index) => (
        <span key={label} className="basket-ticket">
          <StockIcon ticker={label} color={color} size={36} />
          {index === 0 && <span className="truncate">{label}</span>}
        </span>
      ))}
    </span>
  );
}
