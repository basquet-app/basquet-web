import { StockIcon } from "@/components/market/StockIcon";
import type { StockIconSize } from "@/components/market/stock-icon-sizes";
import type { AllocationItem } from "@/types/stock";

type SpheresProps = {
  items: AllocationItem[];
  size?: StockIconSize;
};

export function Spheres({ items, size = 34 }: SpheresProps) {
  return (
    <div className="flex items-center">
      {items.map((it) => (
        <StockIcon key={it.label} ticker={it.label} color={it.color} size={size} className="ring-bg not-first:-ml-2" />
      ))}
    </div>
  );
}
